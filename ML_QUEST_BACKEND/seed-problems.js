const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const { Pool } = require('pg');
const Redis = require('ioredis');

const TEST_CASES_DIR = process.env.TEST_CASES_DIR || path.join(__dirname, 'data', 'testcases');

const problems = [
  {
    slug: 'sum-of-two-numbers',
    title: 'Sum of Two Numbers',
    description: `Given two integers \`a\` and \`b\` from standard input, print their sum \`a + b\`.`,
    difficulty: 'easy',
    tags: ['math', 'basics'],
    constraints: `- \`-10^9 <= a, b <= 10^9\``,
    examples: [
      { input: '3 5', output: '8', explanation: '3 + 5 = 8.' },
      { input: '-2 10', output: '8', explanation: '-2 + 10 = 8.' },
    ],
    acceptance_rate: 92.5,
    testCases: [
      { input: '3 5\n', output: '8\n', isSample: true },
      { input: '-2 10\n', output: '8\n', isSample: true },
      { input: '0 0\n', output: '0\n', isSample: false },
      { input: '1000000 2500000\n', output: '3500000\n', isSample: false },
    ],
  },
  {
    slug: 'two-sum',
    title: 'Two Sum',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    difficulty: 'easy',
    tags: ['array', 'hash-table'],
    constraints: `- \`2 <= nums.length <= 10^4\`\n- \`-10^9 <= nums[i] <= 10^9\`\n- \`-10^9 <= target <= 10^9\`\n- Only one valid answer exists.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    acceptance_rate: 52.4,
    testCases: [
      { input: '4\n2 7 11 15\n9\n', output: '0 1\n', isSample: true },
      { input: '3\n3 2 4\n6\n', output: '1 2\n', isSample: true },
      { input: '2\n3 3\n6\n', output: '0 1\n', isSample: false },
    ],
  },
  {
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    difficulty: 'easy',
    tags: ['string', 'stack'],
    constraints: `- \`1 <= s.length <= 10^4\`\n- \`s\` consists of parentheses only \`'()[]{}'\`.`,
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    acceptance_rate: 40.8,
    testCases: [
      { input: '()\n', output: 'true\n', isSample: true },
      { input: '()[]{}\n', output: 'true\n', isSample: true },
      { input: '(]\n', output: 'false\n', isSample: false },
      { input: '([{}])\n', output: 'true\n', isSample: false },
    ],
  },
  {
    slug: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.`,
    difficulty: 'easy',
    tags: ['array', 'dynamic-programming'],
    constraints: `- \`1 <= prices.length <= 10^5\`\n- \`0 <= prices[i] <= 10^4\``,
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'In this case, no transactions are done and the max profit = 0.' },
    ],
    acceptance_rate: 53.9,
    testCases: [
      { input: '6\n7 1 5 3 6 4\n', output: '5\n', isSample: true },
      { input: '5\n7 6 4 3 1\n', output: '0\n', isSample: true },
      { input: '2\n2 4\n', output: '2\n', isSample: false },
    ],
  },
  {
    slug: 'binary-search',
    title: 'Binary Search',
    description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    difficulty: 'easy',
    tags: ['array', 'binary-search'],
    constraints: `- \`1 <= nums.length <= 10^4\`\n- \`-10^4 < nums[i], target < 10^4\`\n- All the integers in \`nums\` are unique.\n- \`nums\` is sorted in ascending order.`,
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists in nums and its index is 4.' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explanation: '2 does not exist in nums so return -1.' },
    ],
    acceptance_rate: 57.6,
    testCases: [
      { input: '6\n-1 0 3 5 9 12\n9\n', output: '4\n', isSample: true },
      { input: '6\n-1 0 3 5 9 12\n2\n', output: '-1\n', isSample: true },
      { input: '1\n5\n5\n', output: '0\n', isSample: false },
    ],
  },
  {
    slug: 'climbing-stairs',
    title: 'Climbing Stairs',
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?`,
    difficulty: 'easy',
    tags: ['math', 'dynamic-programming'],
    constraints: `- \`1 <= n <= 45\``,
    examples: [
      { input: 'n = 2', output: '2', explanation: 'There are two ways to climb to the top: 1+1 and 2.' },
      { input: 'n = 3', output: '3', explanation: 'There are three ways: 1+1+1, 1+2, and 2+1.' },
    ],
    acceptance_rate: 52.8,
    testCases: [
      { input: '2\n', output: '2\n', isSample: true },
      { input: '3\n', output: '3\n', isSample: true },
      { input: '5\n', output: '8\n', isSample: false },
      { input: '10\n', output: '89\n', isSample: false },
    ],
  },
  {
    slug: 'maximum-subarray',
    title: 'Maximum Subarray',
    description: `Given an integer array \`nums\`, find the subarray with the largest sum, and return its sum.`,
    difficulty: 'medium',
    tags: ['array', 'dynamic-programming'],
    constraints: `- \`1 <= nums.length <= 10^5\`\n- \`-10^4 <= nums[i] <= 10^4\``,
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
      { input: 'nums = [1]', output: '1' },
      { input: 'nums = [5,4,-1,7,8]', output: '23' },
    ],
    acceptance_rate: 50.9,
    testCases: [
      { input: '9\n-2 1 -3 4 -1 2 1 -5 4\n', output: '6\n', isSample: true },
      { input: '1\n1\n', output: '1\n', isSample: true },
      { input: '5\n5 4 -1 7 8\n', output: '23\n', isSample: false },
    ],
  },
  {
    slug: 'palindromic-substrings',
    title: 'Palindromic Substrings',
    description: `Given a string \`s\`, return the number of palindromic substrings in it.

A string is a palindrome when it reads the same backward as forward.

A substring is a contiguous sequence of characters within the string.`,
    difficulty: 'medium',
    tags: ['string', 'dynamic-programming'],
    constraints: `- \`1 <= s.length <= 1000\`\n- \`s\` consists of lowercase English letters.`,
    examples: [
      { input: '"abc"', output: '3', explanation: 'Three palindromic strings: "a", "b", "c".' },
      { input: '"aaa"', output: '6', explanation: 'Six palindromic strings: "a", "a", "a", "aa", "aa", "aaa".' },
    ],
    acceptance_rate: 68.4,
    testCases: [
      { input: '"abc"\n', output: '3\n', isSample: true },
      { input: '"aaa"\n', output: '6\n', isSample: true },
      { input: '"racecar"\n', output: '10\n', isSample: false },
    ],
  },
  {
    slug: 'longest-substring-without-repeating-characters',
    title: 'Longest Substring Without Repeating Characters',
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    difficulty: 'medium',
    tags: ['string', 'hash-table', 'sliding-window'],
    constraints: `- \`0 <= s.length <= 5 * 10^4\`\n- \`s\` consists of English letters, digits, symbols and spaces.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3.' },
    ],
    acceptance_rate: 34.7,
    testCases: [
      { input: 'abcabcbb\n', output: '3\n', isSample: true },
      { input: 'bbbbb\n', output: '1\n', isSample: true },
      { input: 'pwwkew\n', output: '3\n', isSample: false },
    ],
  },
  {
    slug: 'coin-change',
    title: 'Coin Change',
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.`,
    difficulty: 'medium',
    tags: ['array', 'dynamic-programming'],
    constraints: `- \`1 <= coins.length <= 12\`\n- \`1 <= coins[i] <= 2^31 - 1\`\n- \`0 <= amount <= 10^4\``,
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
      { input: 'coins = [1], amount = 0', output: '0' },
    ],
    acceptance_rate: 44.1,
    testCases: [
      { input: '3\n1 2 5\n11\n', output: '3\n', isSample: true },
      { input: '1\n2\n3\n', output: '-1\n', isSample: true },
      { input: '1\n1\n0\n', output: '0\n', isSample: false },
    ],
  },
  {
    slug: 'merge-intervals',
    title: 'Merge Intervals',
    description: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.`,
    difficulty: 'medium',
    tags: ['array', 'sorting'],
    constraints: `- \`1 <= intervals.length <= 10^4\`\n- \`intervals[i].length == 2\`\n- \`0 <= start_i <= end_i <= 10^4\``,
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explanation: 'Since intervals [1,3] and [2,6] overlap, merge them into [1,6].' },
      { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]', explanation: 'Intervals [1,4] and [4,5] are considered overlapping.' },
    ],
    acceptance_rate: 47.3,
    testCases: [
      { input: '4\n1 3\n2 6\n8 10\n15 18\n', output: '1 6\n8 10\n15 18\n', isSample: true },
      { input: '2\n1 4\n4 5\n', output: '1 5\n', isSample: true },
    ],
  },
  {
    slug: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    difficulty: 'hard',
    tags: ['array', 'two-pointers', 'stack'],
    constraints: `- \`n == height.length\`\n- \`1 <= n <= 2 * 10^4\`\n- \`0 <= height[i] <= 10^5\``,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: '6 units of rain water are being trapped.' },
      { input: 'height = [4,2,0,3,2,5]', output: '9' },
    ],
    acceptance_rate: 61.5,
    testCases: [
      { input: '12\n0 1 0 2 1 0 1 3 2 1 2 1\n', output: '6\n', isSample: true },
      { input: '6\n4 2 0 3 2 5\n', output: '9\n', isSample: true },
    ],
  },
  {
    slug: 'edit-distance',
    title: 'Edit Distance',
    description: `Given two strings \`word1\` and \`word2\`, return the minimum number of operations required to convert \`word1\` to \`word2\`.

You have the following three operations permitted on a word:
- Insert a character
- Delete a character
- Replace a character`,
    difficulty: 'hard',
    tags: ['string', 'dynamic-programming'],
    constraints: `- \`0 <= word1.length, word2.length <= 500\`\n- \`word1\` and \`word2\` consist of lowercase English letters.`,
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: '3', explanation: 'horse -> rorse -> rose -> ros' },
      { input: 'word1 = "intention", word2 = "execution"', output: '5' },
    ],
    acceptance_rate: 56.2,
    testCases: [
      { input: 'horse\nros\n', output: '3\n', isSample: true },
      { input: 'intention\nexecution\n', output: '5\n', isSample: true },
    ],
  },
];

async function seed() {
  const dbUrl = process.env.DATABASE_URL;
  const useDbUrl = dbUrl && !dbUrl.includes('localhost') && !dbUrl.includes('127.0.0.1');
  const pool = new Pool(
    useDbUrl
      ? {
          connectionString: dbUrl,
          ssl: dbUrl.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
        }
      : {
          host: process.env.DB_HOST || 'localhost',
          port: Number(process.env.DB_PORT || 5432),
          database: process.env.PROBLEMS_DB_NAME || 'ml_quest_problems',
          user: process.env.DB_USER || 'postgres',
          password: process.env.DB_PASSWORD || 'postgres',
        }
  );

  const redisUrl = process.env.REDIS_URL;
  const useRedisUrl = redisUrl && !redisUrl.includes('localhost') && !redisUrl.includes('127.0.0.1');
  const redis = useRedisUrl
    ? new Redis(redisUrl)
    : new Redis({
        host: process.env.REDIS_HOST || 'localhost',
        port: Number(process.env.REDIS_PORT || 6379),
      });

  try {
    let insertedCount = 0;

    for (const p of problems) {
      const existing = await pool.query('SELECT id FROM problems WHERE slug = $1', [p.slug]);
      let problemId;

      if (existing.rows.length > 0) {
        problemId = existing.rows[0].id;
        const existingTcs = await pool.query(
          'SELECT id, s3_input_key, s3_output_key FROM test_cases WHERE problem_id = $1 ORDER BY created_at ASC',
          [problemId]
        );
        const needsRestore =
          existingTcs.rows.length !== p.testCases.length ||
          existingTcs.rows.some(
            (r) =>
              !r.s3_input_key.startsWith(TEST_CASES_DIR) ||
              !fs.existsSync(r.s3_input_key) ||
              !fs.existsSync(r.s3_output_key)
          );

        if (!needsRestore) {
          console.log(`Skipping existing problem: ${p.slug}`);
          continue;
        }

        if (existingTcs.rows.length === p.testCases.length) {
          for (let i = 0; i < p.testCases.length; i++) {
            const tc = p.testCases[i];
            const testCaseId = existingTcs.rows[i].id;
            const tcDir = path.join(TEST_CASES_DIR, problemId, testCaseId);
            fs.mkdirSync(tcDir, { recursive: true });
            const inputPath = path.join(tcDir, 'input.txt');
            const outputPath = path.join(tcDir, 'output.txt');
            fs.writeFileSync(inputPath, tc.input, 'utf-8');
            fs.writeFileSync(outputPath, tc.output, 'utf-8');
            await pool.query(
              'UPDATE test_cases SET s3_input_key = $1, s3_output_key = $2, is_sample = $3 WHERE id = $4',
              [inputPath, outputPath, tc.isSample, testCaseId]
            );
          }
          console.log(`Restored test cases for: ${p.title} [${p.testCases.length}]`);
          continue;
        }

        await pool.query('DELETE FROM test_cases WHERE problem_id = $1', [problemId]);
      } else {
        const res = await pool.query(
          `INSERT INTO problems (slug, title, description, difficulty, tags, constraints, examples, acceptance_rate, is_premium)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
           RETURNING id`,
          [
            p.slug,
            p.title,
            p.description,
            p.difficulty,
            p.tags,
            p.constraints || null,
            JSON.stringify(p.examples),
            p.acceptance_rate || 0,
            false,
          ]
        );
        problemId = res.rows[0].id;
        insertedCount++;
      }

      for (const tc of p.testCases) {
        const testCaseId = randomUUID();
        const tcDir = path.join(TEST_CASES_DIR, problemId, testCaseId);
        fs.mkdirSync(tcDir, { recursive: true });
        const inputPath = path.join(tcDir, 'input.txt');
        const outputPath = path.join(tcDir, 'output.txt');
        fs.writeFileSync(inputPath, tc.input, 'utf-8');
        fs.writeFileSync(outputPath, tc.output, 'utf-8');

        await pool.query(
          `INSERT INTO test_cases (id, problem_id, s3_input_key, s3_output_key, is_sample)
           VALUES ($1, $2, $3, $4, $5)`,
          [testCaseId, problemId, inputPath, outputPath, tc.isSample]
        );
      }

      console.log(`Seeded: ${p.title} (${p.difficulty}) [${p.testCases.length} test cases]`);
    }

    const keys = await redis.keys('problems:*');
    if (keys.length > 0) {
      await redis.del(...keys);
      console.log(`Cleared ${keys.length} Redis cache key(s).`);
    }

    console.log(`Done! Inserted ${insertedCount} new problem(s).`);
  } finally {
    await pool.end();
    await redis.quit();
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
