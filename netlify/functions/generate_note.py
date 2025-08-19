import os
import openai
import json

# APIキーを環境変数から取得
# Netlifyの環境変数設定で OPENAI_API_KEY を設定する
openai.api_key = os.environ.get("OPENAI_API_KEY")

def handler(event, context):
    """
    Netlify Functionのハンドラ関数
    HTTPリクエストを受け取り、テイスティングノートを生成して返す
    """
    if not openai.api_key:
        return {
            "statusCode": 500,
            "body": json.dumps({"error": "OpenAI API key not configured."})
        }

    try:
        # HTTPリクエストのボディからワインデータを取得
        # フロントエンドからはJSON形式でデータを送ることを想定
        body = json.loads(event['body'])
        wine_data = body.get('wine_data')

        if not wine_data:
            return {
                "statusCode": 400,
                "body": json.dumps({"error": "No wine data provided."})
            }

        # プロンプトの組み立て
        prompt = f"""
        以下のワインの評価データに基づいて、プロのソムリエのような、創造的で魅力的なテイスティングコメントを作成してください。
        単にデータを列挙するのではなく、一つの物語になるように、詩的で美しい表現を心がけてください。

        --- データ ---
        {wine_data}
        --------------

        コメント:
        """

        # OpenAI API呼び出し
        response = openai.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "あなたは世界クラスのソムリエであり、詩人です。"},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=500,
            top_p=1.0,
            frequency_penalty=0.0,
            presence_penalty=0.0
        )

        note = response.choices[0].message.content

        return {
            "statusCode": 200,
            "headers": { "Content-Type": "application/json" },
            "body": json.dumps({"tasting_note": note})
        }

    except Exception as e:
        print(f"エラーが発生しました: {e}")
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }
