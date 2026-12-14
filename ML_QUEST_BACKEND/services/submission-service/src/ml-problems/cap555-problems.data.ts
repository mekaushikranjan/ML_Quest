import { MLTaskType } from '../ml/types';
import type { MLProblem } from './ml-problems.data';

export const CAP555_PROBLEMS: MLProblem[] = [
  {
    id: 'cap555-e01',
    title: 'Retail Store Daily Sales Exploratory Summary',
    slug: 'retail-store-daily-sales-exploratory-summary',
    difficulty: 'easy',
    taskType: MLTaskType.DATAFRAME_ANALYSIS,
    tags: ['cap555', 'unit-1', 'pandas', 'eda'],
    description: `A local retail store records daily sales (INR) and customer footfall for 10 consecutive days. Before building any forecasting or pricing strategy, the store manager needs an exploratory summary of the sales data.

Task:
Given the 10-day retail store dataset as a Pandas DataFrame \`df\` with columns \`Day\`, \`Footfall\`, and \`Sales\`:
1. Display the first 5 rows (\`df.head(5)\`).
2. Calculate and print the Mean, Median, and Standard Deviation (\`ddof=1\`) of the \`Sales\` column rounded to 2 decimal places.
3. Print the shape of the DataFrame.

Output Format:
Shape: (10, 3)
Mean: <value>
Median: <value>
Std: <value>`,
    starterCode: `import pandas as pd

df = pd.DataFrame({
    'Day': list(range(1, 11)),
    'Footfall': [120, 145, 110, 175, 160, 138, 205, 188, 128, 168],
    'Sales': [12000, 15000, 11000, 18000, 16000, 14000, 21000, 19000, 13000, 17000]
})

# TODO: Print df.head(5), Shape, Mean, Median, and Std (2 decimal places)
`,
    evaluationCriteria: [
      'Correct DataFrame creation and head(5) inspection',
      'Accurate Mean (15600.00), Median (15500.00), and Std (3204.16)',
      'Zero missing values verified',
    ],
    hints: [
      'Use df.shape to print (10, 3).',
      'Pandas .std() uses ddof=1 by default.',
    ],
    testCases: [
      { id: 'tc-1', description: 'Print DataFrame shape (10, 3)', expectedOutput: 'Shape: (10, 3)', isHidden: false, check: { type: 'stdout_contains', value: 'Shape: (10, 3)' } },
      { id: 'tc-2', description: 'Print Sales mean', expectedOutput: 'Mean: 15600.00', isHidden: false, check: { type: 'stdout_contains', value: 'Mean: 15600.00' } },
      { id: 'tc-3', description: 'Print Sales median (even n=10)', expectedOutput: 'Median: 15500.00', isHidden: true, check: { type: 'stdout_contains', value: 'Median: 15500.00' } },
      { id: 'tc-4', description: 'Print Sales sample std (ddof=1)', expectedOutput: 'Std: 3204.16', isHidden: true, check: { type: 'stdout_contains', value: 'Std: 3204.16' } },
      { id: 'tc-5', description: 'DataFrame must have at least 10 rows', expectedOutput: 'df: Rows >= 10', isHidden: true, check: { type: 'metric_gte', metricLabel: 'df: Rows', threshold: 10 } },
    ],
  },
  {
    id: 'cap555-e02',
    title: 'Student Study Hours Score Predictor',
    slug: 'student-study-hours-score-predictor',
    difficulty: 'easy',
    taskType: MLTaskType.REGRESSION,
    tags: ['cap555', 'unit-2', 'linear-regression', 'regression'],
    description: `An EdTech coaching center wants to estimate a student's final exam score (0-100) from their weekly self-study hours so mentors can flag students needing extra support.

Task:
Using the given 10-student dataset (\`study_hours\` -> \`score\`), train a \`LinearRegression\` model, compute \`r2\`, \`mse\`, and \`mae\`, and predict the exam score for a new student studying 7.5 hours/week.

Output Format:
Define variables \`model\`, \`r2\`, \`mse\`, \`mae\`.
Print:
Predicted Score (7.5 hrs): <value>
R2: <value>
MSE: <value>
MAE: <value>`,
    starterCode: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

X = np.array([[1],[2],[3],[4],[5],[6],[7],[8],[9],[10]], dtype=float)
y = np.array([35, 42, 49, 54, 61, 68, 74, 82, 88, 95], dtype=float)

# TODO: Fit LinearRegression, compute r2, mse, mae, and predict for [[7.5]]
`,
    evaluationCriteria: [
      'R² Score >= 0.90',
      'MAE <= 4.0',
      'Prediction for 7.5 study hours printed clearly',
    ],
    hints: [
      'Ensure X is 2D (n, 1) when passing to LinearRegression.fit().',
      'Assign variables named model, r2, mse, mae.',
    ],
    testCases: [
      { id: 'tc-1', description: 'R² Score >= 0.90', expectedOutput: 'R² Score >= 0.90', isHidden: false, check: { type: 'metric_gte', metricLabel: 'R² Score', threshold: 0.90 } },
      { id: 'tc-2', description: 'MAE <= 4.0', expectedOutput: 'MAE <= 4.0', isHidden: false, check: { type: 'metric_lte', metricLabel: 'MAE', threshold: 4.0 } },
      { id: 'tc-3', description: 'Print prediction for 7.5 hours', expectedOutput: 'Predicted Score (7.5 hrs):', isHidden: true, check: { type: 'stdout_contains', value: 'Predicted Score (7.5 hrs):' } },
      { id: 'tc-4', description: 'Print R2 metric', expectedOutput: 'R2:', isHidden: true, check: { type: 'stdout_contains', value: 'R2:' } },
    ],
  },
  {
    id: 'cap555-e03',
    title: 'Clinic Diabetes Screening Using KNN',
    slug: 'clinic-diabetes-screening-using-knn',
    difficulty: 'easy',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'knn', 'classification'],
    description: `A primary health center records Blood Glucose (mg/dL) and Age (years) for 12 screened patients (0 = Healthy, 1 = Diabetic) and needs to classify a new walk-in patient with Glucose = 148 and Age = 45.

Task:
Train a \`KNeighborsClassifier(n_neighbors=3)\` on the 12 labelled patient records.
1. Predict whether \`[[148, 45]]\` is \`Healthy\` or \`Diabetic\`.
2. Compute \`accuracy\` and \`f1\` score.

Output Format:
Define \`knn\`, \`accuracy\`, \`f1\`.
Print:
Prediction: Diabetic
Accuracy: <value>
F1 Score: <value>`,
    starterCode: `import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, f1_score

X_train = np.array([
    [85, 22], [92, 25], [105, 30], [110, 28], [98, 35], [118, 40],
    [140, 42], [155, 50], [165, 55], [145, 48], [172, 60], [135, 38]
])
y_train = np.array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1])

# TODO: Fit KNeighborsClassifier(n_neighbors=3), predict [[148, 45]], compute accuracy and f1
`,
    evaluationCriteria: [
      'New patient classified as Diabetic',
      'Accuracy >= 0.80 and F1 Score >= 0.80',
    ],
    hints: ['Odd k=3 avoids vote ties in binary classification.'],
    testCases: [
      { id: 'tc-1', description: 'Classify patient [148, 45] as Diabetic', expectedOutput: 'Prediction: Diabetic', isHidden: false, check: { type: 'stdout_contains', value: 'Prediction: Diabetic' } },
      { id: 'tc-2', description: 'Accuracy >= 0.80', expectedOutput: 'accuracy >= 0.80', isHidden: true, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.80 } },
      { id: 'tc-3', description: 'F1 Score >= 0.80', expectedOutput: 'f1 >= 0.80', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.80 } },
    ],
  },
  {
    id: 'cap555-e04',
    title: 'Email Spam Filter Evaluation Metrics Calculator',
    slug: 'email-spam-filter-evaluation-metrics-calculator',
    difficulty: 'easy',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'metrics', 'classification'],
    description: `A university IT department tested an email spam filter on 12 emails (1 = Spam, 0 = Legitimate). Because falsely blocking an exam notice (False Positive) or missing phishing (False Negative) matters, accuracy alone is not enough.

Task:
Given \`y_true\` and \`y_pred\` for 12 emails, compute \`accuracy\`, \`precision\`, \`recall\`, and \`f1\` using \`sklearn.metrics\` (with \`zero_division=0\`) and print them rounded to 4 decimals along with the confusion matrix.`,
    starterCode: `from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

y_true = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1]
y_pred = [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1]

# TODO: Compute accuracy, precision, recall, f1 (zero_division=0) and print them
`,
    evaluationCriteria: [
      'Correct computation of Accuracy, Precision, Recall, and F1',
      'Exact variable names (accuracy, precision, recall, f1) assigned',
    ],
    hints: ['Pass zero_division=0 to precision_score, recall_score, and f1_score.'],
    testCases: [
      { id: 'tc-1', description: 'Accuracy >= 0.80', expectedOutput: 'accuracy >= 0.80', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.80 } },
      { id: 'tc-2', description: 'Precision >= 0.80', expectedOutput: 'precision >= 0.80', isHidden: false, check: { type: 'metric_gte', metricLabel: 'precision', threshold: 0.80 } },
      { id: 'tc-3', description: 'Recall >= 0.80', expectedOutput: 'recall >= 0.80', isHidden: true, check: { type: 'metric_gte', metricLabel: 'recall', threshold: 0.80 } },
      { id: 'tc-4', description: 'F1 >= 0.80', expectedOutput: 'f1 >= 0.80', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.80 } },
    ],
  },
  {
    id: 'cap555-e05',
    title: 'Loan Applicant Missing Value Imputation & Feature Scaling',
    slug: 'loan-applicant-missing-value-imputation-and-feature-scaling',
    difficulty: 'easy',
    taskType: MLTaskType.DATAFRAME_ANALYSIS,
    tags: ['cap555', 'unit-3', 'imputation', 'scaling'],
    description: `A micro-finance bank collects Age (22-55) and Monthly Income (25,000-90,000 INR) from 8 applicants, but 2 applicants left Income blank.

Task:
Given DataFrame \`df\` with missing values (\`np.nan\`) in \`Income\`:
1. Impute missing \`Income\` values using \`SimpleImputer(strategy='median')\`.
2. Apply \`StandardScaler\` to \`Age\` and \`Income\`.
3. Print \`Missing values after imputation: 0\` and \`Scaled mean: 0.0000\`.`,
    starterCode: `import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler

df = pd.DataFrame({
    'Age': [22, 28, 35, 42, 30, 50, 26, 45],
    'Income': [25000, np.nan, 52000, 75000, np.nan, 90000, 32000, 80000]
})

# TODO: Impute median values, scale with StandardScaler, and print required lines
`,
    evaluationCriteria: [
      'Zero missing values remain in df',
      'Features standardized to zero mean and unit variance',
    ],
    hints: ['Median imputation handles skewed income distributions cleanly.'],
    testCases: [
      { id: 'tc-1', description: 'Zero missing values remain', expectedOutput: 'Missing values after imputation: 0', isHidden: false, check: { type: 'stdout_contains', value: 'Missing values after imputation: 0' } },
      { id: 'tc-2', description: 'Scaled mean is 0.00', expectedOutput: 'Scaled mean: 0.00', isHidden: true, check: { type: 'stdout_contains', value: 'Scaled mean: 0.00' } },
      { id: 'tc-3', description: 'DataFrame keeps all 8 rows', expectedOutput: 'df: Rows >= 8', isHidden: true, check: { type: 'metric_gte', metricLabel: 'df: Rows', threshold: 8 } },
    ],
  },
  {
    id: 'cap555-e06',
    title: 'E-Commerce Category Encoding with OneHotEncoder',
    slug: 'ecommerce-category-encoding-with-onehotencoder',
    difficulty: 'easy',
    taskType: MLTaskType.DATAFRAME_ANALYSIS,
    tags: ['cap555', 'unit-3', 'encoding', 'onehotencoder'],
    description: `An online store stores order records with text categories \`Category\` (Electronics, Clothing, Books) and \`City\` (Delhi, Mumbai). Machine learning models need numeric columns without inventing false numeric order.

Task:
Using \`OneHotEncoder(sparse_output=False)\` from \`sklearn.preprocessing\`, encode \`Category\` and \`City\` of the 6-row DataFrame \`df\` into \`encoded_df\`, and print \`Encoded shape: (6, 5)\` and the column names.`,
    starterCode: `import pandas as pd
from sklearn.preprocessing import OneHotEncoder

df = pd.DataFrame({
    'Category': ['Electronics', 'Clothing', 'Books', 'Electronics', 'Books', 'Clothing'],
    'City': ['Delhi', 'Mumbai', 'Delhi', 'Mumbai', 'Delhi', 'Delhi'],
    'Price': [15000, 1200, 450, 22000, 600, 1800]
})

# TODO: Encode Category and City using OneHotEncoder(sparse_output=False) into encoded_df
`,
    evaluationCriteria: [
      'Correct use of OneHotEncoder(sparse_output=False)',
      'Output shape (6, 5) for the 3+2 unique categories',
    ],
    hints: ['Use encoder.get_feature_names_out(["Category", "City"]) for column names.'],
    testCases: [
      { id: 'tc-1', description: 'Encoded shape is (6, 5)', expectedOutput: 'Encoded shape: (6, 5)', isHidden: false, check: { type: 'stdout_contains', value: 'Encoded shape: (6, 5)' } },
      { id: 'tc-2', description: 'Category_Electronics column exists', expectedOutput: 'Category_Electronics', isHidden: true, check: { type: 'stdout_contains', value: 'Category_Electronics' } },
      { id: 'tc-3', description: 'encoded_df has 5 columns', expectedOutput: 'encoded_df: Columns >= 5', isHidden: true, check: { type: 'metric_gte', metricLabel: 'encoded_df: Columns', threshold: 5 } },
    ],
  },
  {
    id: 'cap555-e07',
    title: 'Botanical Iris Species Classifier Using Naive Bayes',
    slug: 'botanical-iris-species-classifier-using-naive-bayes',
    difficulty: 'easy',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'naive-bayes', 'classification'],
    description: `A botanical research lab wants a fast, lightweight probabilistic classifier to identify 3 Iris flower species from sepal and petal measurements.

Task:
Load the Iris dataset via \`load_iris(return_X_y=True)\`, split 80/20 (\`random_state=42\`), train a \`GaussianNB\` classifier, and print test \`accuracy\` and weighted \`f1\` score.`,
    starterCode: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.metrics import accuracy_score, f1_score

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# TODO: Train GaussianNB, evaluate accuracy and weighted f1
`,
    evaluationCriteria: [
      'Model is GaussianNB',
      'Accuracy >= 0.95 and F1 >= 0.95',
    ],
    hints: ['Use average="weighted" in f1_score for 3-class Iris labels.'],
    testCases: [
      { id: 'tc-1', description: 'Accuracy >= 0.95', expectedOutput: 'accuracy >= 0.95', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.95 } },
      { id: 'tc-2', description: 'Weighted F1 >= 0.95', expectedOutput: 'f1 >= 0.95', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.95 } },
      { id: 'tc-3', description: 'Print Accuracy to stdout', expectedOutput: 'Accuracy:', isHidden: false, check: { type: 'stdout_contains', value: 'Accuracy:' } },
    ],
  },
  {
    id: 'cap555-e08',
    title: 'Smart Home Fire Alarm Logic Using a Perceptron',
    slug: 'smart-home-fire-alarm-logic-using-a-perceptron',
    difficulty: 'easy',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-4', 'perceptron', 'neural-network'],
    description: `A smart-home safety unit has two binary sensors: \`HighTemp\` (0/1) and \`SmokeDetected\` (0/1). An alarm should sound (1) if either sensor triggers (logical OR), and stay silent (0) only when both are 0.

Task:
Train a \`Perceptron(max_iter=100, random_state=42)\` on \`[[0,0],[0,1],[1,0],[1,1]]\`, verify 100% accuracy, and print predictions for \`[0,0]\` and \`[1,0]\`.`,
    starterCode: `import numpy as np
from sklearn.linear_model import Perceptron
from sklearn.metrics import accuracy_score

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = np.array([0, 1, 1, 1])

# TODO: Fit Perceptron, compute accuracy, and print [0,0] -> ... and [1,0] -> ...
`,
    evaluationCriteria: [
      'Perceptron converges to 1.0000 accuracy',
      'Correct predictions printed for [0,0] and [1,0]',
    ],
    hints: ['OR gate is linearly separable so a single Perceptron achieves 100% accuracy.'],
    testCases: [
      { id: 'tc-1', description: 'Accuracy == 1.0', expectedOutput: 'accuracy >= 1.0', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 1.0 } },
      { id: 'tc-2', description: 'Predict [0,0] -> 0', expectedOutput: '[0,0] -> 0', isHidden: false, check: { type: 'stdout_contains', value: '[0,0] -> 0' } },
      { id: 'tc-3', description: 'Predict [1,0] -> 1', expectedOutput: '[1,0] -> 1', isHidden: true, check: { type: 'stdout_contains', value: '[1,0] -> 1' } },
    ],
  },
  {
    id: 'cap555-m01',
    title: 'Bank Loan Approval Pipeline with Logistic Regression',
    slug: 'bank-loan-approval-pipeline-with-logistic-regression',
    difficulty: 'medium',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'unit-3', 'pipeline', 'logistic-regression'],
    description: `A retail bank wants to predict loan approval (1 = Approved, 0 = Rejected) from applicant \`Age\`, \`Income\`, \`CreditScore\`, and \`Employment\` (\`Salaried\`/\`Self-Employed\`). The raw dataset contains missing values and mixed numeric/categorical columns.

Task:
1. Impute missing numeric values with median and one-hot encode \`Employment\`.
2. Scale numeric features using \`StandardScaler\`.
3. Split 75/25 (\`random_state=42\`, \`stratify=y\`) and train \`LogisticRegression\`.
4. Print test \`Accuracy\` and \`F1 Score\`.`,
    starterCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score

df = pd.DataFrame({
    'Age': [24,29,35,42,27,50,31,45,23,38,48,26,33,40,55,28,36,44,25,39,52,30,41,34],
    'Income': [28000,45000,np.nan,85000,32000,95000,52000,np.nan,24000,68000,88000,30000,
               56000,72000,110000,40000,62000,80000,26000,70000,98000,48000,np.nan,59000],
    'CreditScore': [580,660,710,780,610,np.nan,690,760,550,730,790,600,
                    700,740,810,640,720,770,570,735,800,680,750,705],
    'Employment': ['Self-Employed','Salaried','Salaried','Salaried','Self-Employed','Salaried',
                   'Salaried','Salaried','Self-Employed','Salaried','Salaried','Self-Employed',
                   'Salaried','Self-Employed','Salaried','Salaried','Salaried','Salaried',
                   'Self-Employed','Salaried','Salaried','Self-Employed','Salaried','Salaried'],
    'Approved': [0,1,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1]
})

# TODO: Build ColumnTransformer + LogisticRegression Pipeline, compute accuracy and f1
`,
    evaluationCriteria: [
      'Missing values handled without dropping rows',
      'Categorical column encoded and numeric features scaled',
      'Accuracy >= 0.75 and F1 >= 0.70',
    ],
    hints: ['Fit ColumnTransformer inside a Pipeline on X_train only to avoid data leakage.'],
    testCases: [
      { id: 'tc-1', description: 'Accuracy >= 0.75', expectedOutput: 'accuracy >= 0.75', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.75 } },
      { id: 'tc-2', description: 'F1 Score >= 0.70', expectedOutput: 'f1 >= 0.70', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.70 } },
      { id: 'tc-3', description: 'Print Accuracy:', expectedOutput: 'Accuracy:', isHidden: false, check: { type: 'stdout_contains', value: 'Accuracy:' } },
      { id: 'tc-4', description: 'Print F1 Score:', expectedOutput: 'F1 Score:', isHidden: true, check: { type: 'stdout_contains', value: 'F1 Score:' } },
    ],
  },
  {
    id: 'cap555-m02',
    title: 'Employee Salary Predictor with Random Forest Regressor',
    slug: 'employee-salary-predictor-with-random-forest-regressor',
    difficulty: 'medium',
    taskType: MLTaskType.REGRESSION,
    tags: ['cap555', 'unit-2', 'unit-3', 'random-forest', 'regression'],
    description: `An HR analytics team wants to predict employee annual compensation (LPA) based on \`YearsExperience\`, \`ProjectsDelivered\`, \`PerformanceRating\`, and \`DegreeLevel\` (\`Bachelors\`/\`Masters\`/\`PhD\`).

Task:
Using the deterministic 120-employee dataset (\`np.random.seed(42)\`):
1. Encode \`DegreeLevel\`.
2. Split 80/20 (\`random_state=42\`) and train \`RandomForestRegressor(n_estimators=100, random_state=42)\`.
3. Compute and print \`R2\`, \`MSE\`, and \`MAE\`.`,
    starterCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

np.random.seed(42)
n = 120
exp = np.random.uniform(0, 15, n)
proj = np.random.randint(1, 25, n)
rating = np.random.uniform(2.5, 5.0, n)
deg = np.random.choice(['Bachelors', 'Masters', 'PhD'], n, p=[0.5, 0.35, 0.15])
deg_bonus = np.where(deg == 'PhD', 4.0, np.where(deg == 'Masters', 2.0, 0.0))
salary = 4.0 + 1.1 * exp + 0.2 * proj + 1.2 * rating + deg_bonus + np.random.normal(0, 1.0, n)

df = pd.DataFrame({'Exp': exp, 'Proj': proj, 'Rating': rating, 'Degree': deg})

# TODO: Encode Degree, split 80/20, fit RandomForestRegressor, compute r2, mse, mae
`,
    evaluationCriteria: [
      'Categorical DegreeLevel encoded cleanly',
      'R² Score >= 0.75 and MAE <= 2.5',
    ],
    hints: ['Use pd.get_dummies(df, columns=["Degree"]) or OneHotEncoder.'],
    testCases: [
      { id: 'tc-1', description: 'R² Score >= 0.75', expectedOutput: 'R² Score >= 0.75', isHidden: false, check: { type: 'metric_gte', metricLabel: 'R² Score', threshold: 0.75 } },
      { id: 'tc-2', description: 'MAE <= 2.5', expectedOutput: 'MAE <= 2.5', isHidden: true, check: { type: 'metric_lte', metricLabel: 'MAE', threshold: 2.5 } },
      { id: 'tc-3', description: 'Print R2:', expectedOutput: 'R2:', isHidden: false, check: { type: 'stdout_contains', value: 'R2:' } },
      { id: 'tc-4', description: 'Print MAE:', expectedOutput: 'MAE:', isHidden: true, check: { type: 'stdout_contains', value: 'MAE:' } },
    ],
  },
  {
    id: 'cap555-m03',
    title: 'Telecom Customer Churn Prediction with Decision Tree & ROC-AUC',
    slug: 'telecom-customer-churn-prediction-with-decision-tree-roc-auc',
    difficulty: 'medium',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'decision-tree', 'roc-auc'],
    description: `A telecom company wants an interpretable rule-based model to identify subscribers likely to cancel their plan (\`Churn=1\`) based on \`MonthlyBill\`, \`TenureMonths\`, and \`SupportCalls\`.

Task:
Split the 200-customer dataset 80/20 (\`random_state=42\`), train \`DecisionTreeClassifier(max_depth=4, random_state=42)\`, and compute \`accuracy\`, \`f1\`, and \`roc_auc\` (using \`predict_proba\`).`,
    starterCode: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score

np.random.seed(42)
n = 200
bill = np.random.uniform(20, 120, n)
tenure = np.random.randint(1, 60, n)
calls = np.random.randint(0, 8, n)
X = np.column_stack([bill, tenure, calls])
y = ((calls >= 4) | ((bill > 85) & (tenure < 15))).astype(int)

# TODO: Split 80/20, fit DecisionTreeClassifier(max_depth=4), compute accuracy, f1, roc_auc
`,
    evaluationCriteria: [
      'Bounded tree depth prevents overfitting',
      'Accuracy >= 0.75, F1 >= 0.70, ROC-AUC >= 0.75',
    ],
    hints: ['Pass predict_proba(X_test)[:, 1] to roc_auc_score.'],
    testCases: [
      { id: 'tc-1', description: 'Accuracy >= 0.75', expectedOutput: 'accuracy >= 0.75', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.75 } },
      { id: 'tc-2', description: 'F1 >= 0.70', expectedOutput: 'f1 >= 0.70', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.70 } },
      { id: 'tc-3', description: 'ROC-AUC >= 0.75', expectedOutput: 'roc_auc >= 0.75', isHidden: true, check: { type: 'metric_gte', metricLabel: 'roc_auc', threshold: 0.75 } },
      { id: 'tc-4', description: 'Print ROC-AUC:', expectedOutput: 'ROC-AUC:', isHidden: false, check: { type: 'stdout_contains', value: 'ROC-AUC:' } },
    ],
  },
  {
    id: 'cap555-m04',
    title: 'Agricultural Wheat Yield Prediction After IQR Outlier Removal',
    slug: 'agricultural-wheat-yield-prediction-after-iqr-outlier-removal',
    difficulty: 'medium',
    taskType: MLTaskType.REGRESSION,
    tags: ['cap555', 'unit-2', 'unit-3', 'outliers', 'iqr', 'regression'],
    description: `An agritech startup predicts wheat yield (tons/hectare) from seasonal rainfall (mm) and fertilizer (kg/ha), but 2 malfunctioning IoT weather stations logged corrupted yield outliers (45.0 and -12.0).

Task:
1. Identify and remove outliers in \`Yield\` using the IQR method (\`[Q1 - 1.5*IQR, Q3 + 1.5*IQR]\`).
2. Print \`Outliers removed: 2\`.
3. Train \`LinearRegression\` on the cleaned data and report \`R2\`, \`MSE\`, and \`MAE\`.`,
    starterCode: `import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

df = pd.DataFrame({
    'Rainfall':   [300,350,400,450,500,550,600,650,320,380,420,480,520,580, 410, 460],
    'Fertilizer': [40, 45, 50, 55, 60, 65, 70, 75, 42, 48, 52, 58, 62, 68,  50,  55],
    'Yield':      [2.1,2.5,2.9,3.3,3.7,4.1,4.5,4.9,2.3,2.7,3.1,3.5,3.9,4.3, 45.0, -12.0]
})

# TODO: Remove IQR outliers on Yield, fit LinearRegression, compute r2, mse, mae
`,
    evaluationCriteria: [
      'Exactly 2 outliers detected and removed via IQR',
      'Cleaned LinearRegression achieves R² >= 0.85',
    ],
    hints: ['Compute q1 = df["Yield"].quantile(0.25), q3 = df["Yield"].quantile(0.75), iqr = q3 - q1.'],
    testCases: [
      { id: 'tc-1', description: 'Remove 2 outliers via IQR', expectedOutput: 'Outliers removed: 2', isHidden: false, check: { type: 'stdout_contains', value: 'Outliers removed: 2' } },
      { id: 'tc-2', description: 'R² Score >= 0.85 after cleaning', expectedOutput: 'R² Score >= 0.85', isHidden: false, check: { type: 'metric_gte', metricLabel: 'R² Score', threshold: 0.85 } },
      { id: 'tc-3', description: 'MAE <= 0.35 after cleaning', expectedOutput: 'MAE <= 0.35', isHidden: true, check: { type: 'metric_lte', metricLabel: 'MAE', threshold: 0.35 } },
    ],
  },
  {
    id: 'cap555-m05',
    title: 'Mall Customer Segmentation: K-Means vs Hierarchical Clustering',
    slug: 'mall-customer-segmentation-kmeans-vs-hierarchical-clustering',
    difficulty: 'medium',
    taskType: MLTaskType.CLUSTERING,
    tags: ['cap555', 'unit-3', 'kmeans', 'hierarchical', 'clustering'],
    description: `A retail mall wants to segment 160 shoppers by \`AnnualIncome\` and \`SpendingScore\` into 4 marketing personas and compare K-Means against Hierarchical (Agglomerative) Clustering.

Task:
1. Scale features using \`StandardScaler\`.
2. Fit \`KMeans(n_clusters=4, random_state=42, n_init=10)\` and \`AgglomerativeClustering(n_clusters=4)\`.
3. Print \`KMeans Silhouette:\`, \`KMeans Inertia:\`, and \`Hierarchical Silhouette:\`.`,
    starterCode: `import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans, AgglomerativeClustering
from sklearn.metrics import silhouette_score

np.random.seed(42)
X = np.vstack([
    np.random.normal([25, 20], [5, 6], (40, 2)),
    np.random.normal([25, 80], [5, 6], (40, 2)),
    np.random.normal([85, 20], [6, 6], (40, 2)),
    np.random.normal([85, 80], [6, 6], (40, 2)),
])

# TODO: Scale X, fit KMeans and AgglomerativeClustering, print Silhouette & Inertia
`,
    evaluationCriteria: [
      'Both KMeans and AgglomerativeClustering fitted on scaled data',
      'Silhouette Score >= 0.50',
    ],
    hints: ['Use X_scaled for both clustering and silhouette_score.'],
    testCases: [
      { id: 'tc-1', description: 'Print KMeans Silhouette', expectedOutput: 'KMeans Silhouette:', isHidden: false, check: { type: 'stdout_contains', value: 'KMeans Silhouette:' } },
      { id: 'tc-2', description: 'Print Hierarchical Silhouette', expectedOutput: 'Hierarchical Silhouette:', isHidden: false, check: { type: 'stdout_contains', value: 'Hierarchical Silhouette:' } },
      { id: 'tc-3', description: 'Print KMeans Inertia', expectedOutput: 'KMeans Inertia:', isHidden: true, check: { type: 'stdout_contains', value: 'KMeans Inertia:' } },
      { id: 'tc-4', description: 'Silhouette Score >= 0.50', expectedOutput: 'Silhouette Score >= 0.50', isHidden: true, check: { type: 'metric_gte', metricLabel: 'Silhouette Score', threshold: 0.50 } },
    ],
  },
  {
    id: 'cap555-m06',
    title: 'Wine Chemistry Dimensionality Reduction: PCA & t-SNE',
    slug: 'wine-chemistry-dimensionality-reduction-pca-and-tsne',
    difficulty: 'medium',
    taskType: MLTaskType.DIMENSIONALITY_REDUCTION,
    tags: ['cap555', 'unit-3', 'pca', 'tsne', 'dimensionality-reduction'],
    description: `A beverage quality lab measures 13 chemical features on 178 wines (\`load_wine\`). Before plotting visual maps, compress 13 dimensions down to 2 using both PCA (linear) and t-SNE (non-linear).

Task:
1. Load \`load_wine()\` and standardize \`X\` with \`StandardScaler\`.
2. Fit \`PCA(n_components=2, random_state=42)\` and print \`PCA shape: (178, 2)\` and \`PCA explained variance:\`.
3. Fit \`TSNE(n_components=2, random_state=42, perplexity=30)\` and print \`t-SNE shape: (178, 2)\`.`,
    starterCode: `from sklearn.datasets import load_wine
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE

X, y = load_wine(return_X_y=True)

# TODO: Standardize X, apply PCA(n_components=2) and TSNE(n_components=2)
`,
    evaluationCriteria: [
      'Features scaled prior to reduction',
      'Both PCA and t-SNE reduce (178, 13) to (178, 2)',
      'PCA 2-component explained variance >= 50%',
    ],
    hints: ['Without StandardScaler, proline dominates PCA variance.'],
    testCases: [
      { id: 'tc-1', description: 'PCA shape (178, 2)', expectedOutput: 'PCA shape: (178, 2)', isHidden: false, check: { type: 'stdout_contains', value: 'PCA shape: (178, 2)' } },
      { id: 'tc-2', description: 't-SNE shape (178, 2)', expectedOutput: 't-SNE shape: (178, 2)', isHidden: true, check: { type: 'stdout_contains', value: 't-SNE shape: (178, 2)' } },
      { id: 'tc-3', description: 'Total Explained Variance >= 0.50', expectedOutput: 'Total Explained Variance >= 0.50', isHidden: true, check: { type: 'metric_gte', metricLabel: 'Total Explained Variance', threshold: 0.50 } },
    ],
  },
  {
    id: 'cap555-m07',
    title: 'Breast Tumor Classification with SVM & Cross-Validation',
    slug: 'breast-tumor-classification-with-svm-and-cross-validation',
    difficulty: 'medium',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'svm', 'cross-validation', 'classification'],
    description: `A diagnostic oncology lab classifies breast mass biopsies (\`load_breast_cancer()\`) across 30 features and needs reliable estimates across multiple splits.

Task:
1. Build a \`Pipeline\` with \`StandardScaler\` and \`SVC(kernel='rbf', C=1.0, random_state=42)\`.
2. Evaluate 5-fold CV (\`cross_val_score\`) and print \`CV Accuracy:\`.
3. Fit on an 80/20 stratified split (\`random_state=42\`) and print \`Accuracy:\` and \`F1 Score:\`.`,
    starterCode: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, f1_score

X, y = load_breast_cancer(return_X_y=True)

# TODO: Build Pipeline(StandardScaler, SVC), compute 5-fold CV, accuracy, and f1
`,
    evaluationCriteria: [
      'Pipeline combines scaling + RBF SVC',
      '5-fold CV accuracy printed',
      'Test Accuracy >= 0.95 and F1 >= 0.95',
    ],
    hints: ['Putting StandardScaler inside Pipeline prevents data leakage across CV folds.'],
    testCases: [
      { id: 'tc-1', description: 'Print 5-fold CV Accuracy', expectedOutput: 'CV Accuracy:', isHidden: false, check: { type: 'stdout_contains', value: 'CV Accuracy:' } },
      { id: 'tc-2', description: 'Test Accuracy >= 0.95', expectedOutput: 'accuracy >= 0.95', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.95 } },
      { id: 'tc-3', description: 'Test F1 >= 0.95', expectedOutput: 'f1 >= 0.95', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.95 } },
    ],
  },
  {
    id: 'cap555-m08',
    title: 'Diagnosing Overfitting vs Underfitting via Tree Depth',
    slug: 'diagnosing-overfitting-vs-underfitting-via-tree-depth',
    difficulty: 'medium',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-1', 'unit-2', 'bias-variance', 'overfitting'],
    description: `A junior analyst trained a Decision Tree on noisy customer data and got 100% training accuracy, but production accuracy dropped sharply. Demonstrate Underfitting, Balanced Fit, and Overfitting.

Task:
Using \`make_classification(n_samples=300, n_features=10, n_informative=5, flip_y=0.10, random_state=42)\` and an 80/20 split:
1. Train \`DecisionTreeClassifier\` with \`max_depth=1\`, \`max_depth=4\`, and \`max_depth=None\`.
2. Print train & test accuracy for each depth and assign the best generalizing model's \`accuracy\` and \`f1\`.`,
    starterCode: `from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, f1_score

X, y = make_classification(n_samples=300, n_features=10, n_informative=5, flip_y=0.10, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# TODO: Compare max_depth in [1, 4, None], print Depth=..., and evaluate best model
`,
    evaluationCriteria: [
      'Train and test accuracies compared across 3 complexity levels',
      'Overfitting gap shown on Depth=None',
      'Balanced model test accuracy >= 0.75',
    ],
    hints: ['Depth=None memorizes the 10% label noise (Train=1.00, lower Test).'],
    testCases: [
      { id: 'tc-1', description: 'Log Depth=1 results', expectedOutput: 'Depth=1', isHidden: false, check: { type: 'stdout_contains', value: 'Depth=1' } },
      { id: 'tc-2', description: 'Log Depth=4 results', expectedOutput: 'Depth=4', isHidden: false, check: { type: 'stdout_contains', value: 'Depth=4' } },
      { id: 'tc-3', description: 'Log Depth=None results', expectedOutput: 'Depth=None', isHidden: true, check: { type: 'stdout_contains', value: 'Depth=None' } },
      { id: 'tc-4', description: 'Balanced Accuracy >= 0.75', expectedOutput: 'accuracy >= 0.75', isHidden: true, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.75 } },
    ],
  },
  {
    id: 'cap555-h01',
    title: 'Multi-Model Housing Benchmark with Regularization',
    slug: 'multi-model-housing-benchmark-with-regularization',
    difficulty: 'hard',
    taskType: MLTaskType.REGRESSION,
    tags: ['cap555', 'unit-2', 'ridge', 'regularization', 'regression'],
    description: `A real-estate analytics platform wants to benchmark Linear Regression, Ridge (L2 Regularization), Decision Tree Regressor, and Random Forest Regressor on a 300-property dataset containing correlated features.

Task:
1. Split 80/20 (\`random_state=42\`).
2. Train \`LinearRegression\`, \`Ridge(alpha=10.0)\` (with \`StandardScaler\`), \`DecisionTreeRegressor(max_depth=6, random_state=42)\`, and \`RandomForestRegressor(n_estimators=100, random_state=42)\`.
3. Print R², MSE, and MAE for all 4 models, and assign the highest-R² model's \`model\`, \`r2\`, \`mse\`, \`mae\`.`,
    starterCode: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error

np.random.seed(42)
n = 300
area = np.random.uniform(600, 3500, n)
rooms = (area / 500).round() + np.random.randint(0, 2, n)
baths = np.maximum(1, rooms - 1)
age = np.random.uniform(0, 40, n)
dist = np.random.uniform(1, 25, n)
X = np.column_stack([area, rooms, baths, age, dist])
y = 15 + 0.03 * area + 2.0 * rooms - 0.3 * age - 0.8 * dist + np.random.normal(0, 3, n)

# TODO: Benchmark all 4 regressors and select Best Model
`,
    evaluationCriteria: [
      'All 4 syllabus regressors trained on identical split',
      'Best model selected programmatically by test R² (>= 0.85)',
    ],
    hints: ['Scale features inside a Pipeline for Ridge so L2 regularization is fair across units.'],
    testCases: [
      { id: 'tc-1', description: 'Log LinearRegression metrics', expectedOutput: 'LinearRegression', isHidden: false, check: { type: 'stdout_contains', value: 'LinearRegression' } },
      { id: 'tc-2', description: 'Log Ridge metrics', expectedOutput: 'Ridge', isHidden: false, check: { type: 'stdout_contains', value: 'Ridge' } },
      { id: 'tc-3', description: 'Log RandomForestRegressor metrics', expectedOutput: 'RandomForestRegressor', isHidden: true, check: { type: 'stdout_contains', value: 'RandomForestRegressor' } },
      { id: 'tc-4', description: 'Print Best Model:', expectedOutput: 'Best Model:', isHidden: true, check: { type: 'stdout_contains', value: 'Best Model:' } },
      { id: 'tc-5', description: 'Best R² Score >= 0.85', expectedOutput: 'R² Score >= 0.85', isHidden: true, check: { type: 'metric_gte', metricLabel: 'R² Score', threshold: 0.85 } },
    ],
  },
  {
    id: 'cap555-h02',
    title: 'Credit Risk Pipeline with Feature Selection & Stratified CV',
    slug: 'credit-risk-pipeline-with-feature-selection-and-stratified-cv',
    difficulty: 'hard',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'unit-3', 'feature-selection', 'stratified-cv'],
    description: `A fintech lender has 12 applicant features to predict loan default, but 5 features are uninformative noise and 5% of entries are missing.

Task:
1. Build a \`Pipeline\` with \`SimpleImputer(strategy='median')\`, \`StandardScaler()\`, \`SelectKBest(f_classif, k=6)\`, and \`LogisticRegression(class_weight='balanced', random_state=42)\`.
2. Evaluate with 5-fold \`StratifiedKFold\` CV ROC-AUC and an 80/20 test split.
3. Print \`Selected features:\`, \`CV ROC-AUC:\`, \`Accuracy:\`, and \`F1 Score:\`.`,
    starterCode: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score

X, y = make_classification(n_samples=400, n_features=12, n_informative=5, n_redundant=2, weights=[0.7, 0.3], random_state=42)
rng = np.random.RandomState(42)
mask = rng.rand(*X.shape) < 0.05
X[mask] = np.nan

# TODO: Build 4-step leak-free Pipeline, run StratifiedKFold CV, and evaluate on 80/20 split
`,
    evaluationCriteria: [
      'Missing values imputed, features scaled, top 6 selected via Filter method',
      'Stratified CV ROC-AUC & test ROC-AUC >= 0.80',
    ],
    hints: ['Put SelectKBest inside the Pipeline so feature selection never sees test labels.'],
    testCases: [
      { id: 'tc-1', description: 'Print Selected features:', expectedOutput: 'Selected features:', isHidden: false, check: { type: 'stdout_contains', value: 'Selected features:' } },
      { id: 'tc-2', description: 'Print CV ROC-AUC:', expectedOutput: 'CV ROC-AUC:', isHidden: false, check: { type: 'stdout_contains', value: 'CV ROC-AUC:' } },
      { id: 'tc-3', description: 'Test ROC-AUC >= 0.80', expectedOutput: 'roc_auc >= 0.80', isHidden: true, check: { type: 'metric_gte', metricLabel: 'roc_auc', threshold: 0.80 } },
      { id: 'tc-4', description: 'Test Accuracy >= 0.72', expectedOutput: 'accuracy >= 0.72', isHidden: true, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.72 } },
    ],
  },
  {
    id: 'cap555-h03',
    title: 'PCA-Compressed Customer Behavior Clustering & Noise Isolation',
    slug: 'pca-compressed-customer-behavior-clustering-and-noise-isolation',
    difficulty: 'hard',
    taskType: MLTaskType.CLUSTERING,
    tags: ['cap555', 'unit-3', 'pca', 'kmeans', 'dbscan'],
    description: `An e-commerce analytics team tracks 8 behavioral features across 250 shoppers plus 10 anomalous scraper/bot accounts.

Task:
1. Standardize the 260x8 dataset using \`StandardScaler\`.
2. Apply \`PCA(n_components=0.90, random_state=42)\` to retain >= 90% variance.
3. Cluster the PCA-reduced data using both \`KMeans(n_clusters=3, random_state=42, n_init=10)\` and \`DBSCAN(eps=1.5, min_samples=6)\`.
4. Print \`PCA components:\`, \`KMeans Silhouette:\`, and \`DBSCAN noise points:\`.`,
    starterCode: `import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans, DBSCAN
from sklearn.metrics import silhouette_score

np.random.seed(42)
g1 = np.random.normal(0, 0.7, (85, 8))
g2 = np.random.normal(5, 0.7, (85, 8))
g3 = np.random.normal(-5, 0.7, (80, 8))
bots = np.random.uniform(12, 18, (10, 8))
X = np.vstack([g1, g2, g3, bots])

# TODO: Scale X, reduce with PCA(n_components=0.90), run KMeans and DBSCAN
`,
    evaluationCriteria: [
      'PCA retains >= 90% variance',
      'Both KMeans and DBSCAN evaluated on PCA features',
      'Silhouette Score >= 0.35 and bot noise points detected',
    ],
    hints: ['DBSCAN labels noise points as -1.'],
    testCases: [
      { id: 'tc-1', description: 'Print PCA components:', expectedOutput: 'PCA components:', isHidden: false, check: { type: 'stdout_contains', value: 'PCA components:' } },
      { id: 'tc-2', description: 'Print DBSCAN noise points:', expectedOutput: 'DBSCAN noise points:', isHidden: false, check: { type: 'stdout_contains', value: 'DBSCAN noise points:' } },
      { id: 'tc-3', description: 'Silhouette Score >= 0.35', expectedOutput: 'Silhouette Score >= 0.35', isHidden: true, check: { type: 'metric_gte', metricLabel: 'Silhouette Score', threshold: 0.35 } },
    ],
  },
  {
    id: 'cap555-h04',
    title: 'Hyperparameter Tuning & Multi-Classifier Benchmark',
    slug: 'hyperparameter-tuning-and-multi-classifier-benchmark',
    difficulty: 'hard',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-2', 'unit-4', 'gridsearchcv', 'hyperparameter-tuning'],
    description: `A wine quality authentication lab wants to classify 3 wine cultivars (\`load_wine()\`) with maximum weighted F1 score by tuning KNN, SVM, and Random Forest via GridSearchCV.

Task:
1. Split \`load_wine()\` 80/20 (\`random_state=42\`, \`stratify=y\`).
2. Tune KNN, SVC, and RandomForestClassifier inside Pipelines using \`GridSearchCV(cv=5, scoring='f1_weighted')\`.
3. Print best params & test F1 for each and \`Best Classifier:\`, assigning winner's \`clf\`, \`accuracy\`, and \`f1\`.`,
    starterCode: `from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, f1_score

X, y = load_wine(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# TODO: Run GridSearchCV for KNN, SVC, RandomForest and print Best Classifier
`,
    evaluationCriteria: [
      'GridSearchCV runs on training set only',
      'Pipeline scales features cleanly for KNN and SVC',
      'Final Accuracy >= 0.94 and F1 >= 0.94',
    ],
    hints: ['Use m__param syntax inside Pipeline parameter grids.'],
    testCases: [
      { id: 'tc-1', description: 'Print KNN results', expectedOutput: 'KNN', isHidden: false, check: { type: 'stdout_contains', value: 'KNN' } },
      { id: 'tc-2', description: 'Print SVC results', expectedOutput: 'SVC', isHidden: false, check: { type: 'stdout_contains', value: 'SVC' } },
      { id: 'tc-3', description: 'Print RandomForest results', expectedOutput: 'RandomForest', isHidden: true, check: { type: 'stdout_contains', value: 'RandomForest' } },
      { id: 'tc-4', description: 'Print Best Classifier:', expectedOutput: 'Best Classifier:', isHidden: true, check: { type: 'stdout_contains', value: 'Best Classifier:' } },
      { id: 'tc-5', description: 'Accuracy >= 0.94', expectedOutput: 'accuracy >= 0.94', isHidden: true, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.94 } },
      { id: 'tc-6', description: 'F1 >= 0.94', expectedOutput: 'f1 >= 0.94', isHidden: true, check: { type: 'metric_gte', metricLabel: 'f1', threshold: 0.94 } },
    ],
  },
  {
    id: 'cap555-h05',
    title: 'Handwritten Digit Classification Using a Multilayer Perceptron (MLP)',
    slug: 'handwritten-digit-classification-using-mlp',
    difficulty: 'hard',
    taskType: MLTaskType.NEURAL_NETWORK,
    tags: ['cap555', 'unit-4', 'mlp', 'neural-network', 'keras'],
    description: `A postal sorting facility scans 8x8 pixel handwritten zip-code digits (\`load_digits()\`, 64 features, 10 classes 0-9) and needs a feedforward Multilayer Perceptron (MLP) to recognize them accurately.

Task:
1. Load \`load_digits()\`, normalize pixels (\`X / 16.0\`), and split 80/20 (\`random_state=42\`).
2. Build a 3-layer MLP (\`Dense(128, 'relu') -> Dense(64, 'relu') -> Dense(10, 'softmax')\`) using \`MLPClassifier\` or Keras/PyTorch.
3. Train and print \`Test Accuracy: <value>\` (>= 0.94).`,
    starterCode: `import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

np.random.seed(42)
X, y = load_digits(return_X_y=True)
X = X / 16.0
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# TODO: Build and train MLP (hidden_layer_sizes=(128, 64)) and print Test Accuracy
`,
    evaluationCriteria: [
      'Valid MLP architecture (ReLU hidden layers)',
      'Pixel inputs normalized to [0, 1]',
      'Test Accuracy >= 0.94 printed',
    ],
    hints: ['Normalizing X / 16.0 speeds up convergence significantly.'],
    testCases: [
      { id: 'tc-1', description: 'Print Test Accuracy:', expectedOutput: 'Test Accuracy:', isHidden: false, check: { type: 'stdout_contains', value: 'Test Accuracy:' } },
      { id: 'tc-2', description: 'Test Accuracy >= 0.94 (stdout)', expectedOutput: 'Test Accuracy: 0.9', isHidden: true, check: { type: 'stdout_contains', value: 'Test Accuracy: 0.9' } },
    ],
  },
  {
    id: 'cap555-h06',
    title: 'Basic CNN Digit Recognizer & Training History Logging',
    slug: 'basic-cnn-digit-recognizer-and-training-history',
    difficulty: 'hard',
    taskType: MLTaskType.NEURAL_NETWORK,
    tags: ['cap555', 'unit-4', 'cnn', 'neural-network'],
    description: `To preserve spatial 2D pixel neighborhoods lost by flattening into a 1D vector, build a compact 2D Convolutional Neural Network (CNN) over 8x8x1 digit images and track epoch-wise loss/accuracy curves.

Task:
1. Load \`load_digits()\`, normalize pixels to \`[0, 1]\`, and reshape to \`(N, 8, 8, 1)\`.
2. Train a basic CNN (Conv2D + MaxPooling2D + Flatten + Dense) for 15 epochs with validation split.
3. Print epoch-by-epoch metrics (\`Epoch 15: ... val_acc=...\`) and \`Test Accuracy: <value>\`.`,
    starterCode: `import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

np.random.seed(42)
X, y = load_digits(return_X_y=True)
X = (X / 16.0).reshape(-1, 8, 8, 1)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# TODO: Build CNN (or fallback if TF unavailable), log Epoch 1..15 with val_acc, and print Test Accuracy
`,
    evaluationCriteria: [
      'Valid 4D tensor reshape (N, 8, 8, 1)',
      'Training/validation curve history logged and Test Accuracy >= 0.93',
    ],
    hints: ['Use tf.keras.Sequential with Conv2D(16, (3,3)), MaxPooling2D((2,2)), Flatten(), Dense(32), Dense(10).'],
    testCases: [
      { id: 'tc-1', description: 'Print Test Accuracy:', expectedOutput: 'Test Accuracy:', isHidden: false, check: { type: 'stdout_contains', value: 'Test Accuracy:' } },
      { id: 'tc-2', description: 'Log Epoch 15', expectedOutput: 'Epoch 15', isHidden: false, check: { type: 'stdout_contains', value: 'Epoch 15' } },
      { id: 'tc-3', description: 'Log validation accuracy (val_acc)', expectedOutput: 'val_acc', isHidden: true, check: { type: 'stdout_contains', value: 'val_acc' } },
    ],
  },
  {
    id: 'cap555-h07',
    title: 'Fairness Audit & Model Serialization for Loan Deployment',
    slug: 'fairness-audit-and-model-serialization-for-loan-deployment',
    difficulty: 'hard',
    taskType: MLTaskType.CLASSIFICATION,
    tags: ['cap555', 'unit-5', 'fairness', 'joblib', 'deployment'],
    description: `Before deploying a loan approval classifier behind a production REST API, a bank's compliance team must (1) audit the model for demographic bias between Group 0 and Group 1 applicants, and (2) serialize and reload the trained model cleanly.

Task:
1. Train \`LogisticRegression\` on \`['Income', 'CreditScore']\` (excluding \`Group\`).
2. Compute Demographic Parity Difference and Disparate Impact Ratio.
3. Save with \`joblib.dump(clf, 'loan_model.joblib')\`, reload, and verify predictions match 100%.`,
    starterCode: `import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score

np.random.seed(42)
n = 100
group = np.random.choice([0, 1], n)
income = np.random.normal(55000, 15000, n)
credit = np.random.normal(680, 60, n)
y = ((income > 50000) & (credit > 660)).astype(int)
X = np.column_stack([income, credit])

# TODO: Train LogisticRegression, compute fairness metrics, save/reload via joblib, print results
`,
    evaluationCriteria: [
      'Sensitive attribute excluded from features',
      'Fairness metrics (Demographic Parity Diff & Disparate Impact) computed',
      'Model serialized and verified after reload',
    ],
    hints: ['Demographic Parity Diff = abs(r1 - r0); Disparate Impact = min(r0, r1) / max(r0, r1).'],
    testCases: [
      { id: 'tc-1', description: 'Accuracy >= 0.80', expectedOutput: 'accuracy >= 0.80', isHidden: false, check: { type: 'metric_gte', metricLabel: 'accuracy', threshold: 0.80 } },
      { id: 'tc-2', description: 'Print Demographic Parity Diff:', expectedOutput: 'Demographic Parity Diff:', isHidden: false, check: { type: 'stdout_contains', value: 'Demographic Parity Diff:' } },
      { id: 'tc-3', description: 'Print Disparate Impact:', expectedOutput: 'Disparate Impact:', isHidden: true, check: { type: 'stdout_contains', value: 'Disparate Impact:' } },
      { id: 'tc-4', description: 'Verify joblib reload predictions match', expectedOutput: 'Reload verified: True', isHidden: true, check: { type: 'stdout_contains', value: 'Reload verified: True' } },
    ],
  },
  {
    id: 'cap555-h08',
    title: 'Fraud Anomaly Detection Using an Autoencoder',
    slug: 'fraud-anomaly-detection-using-an-autoencoder',
    difficulty: 'hard',
    taskType: MLTaskType.NEURAL_NETWORK,
    tags: ['cap555', 'unit-6', 'autoencoder', 'anomaly-detection'],
    description: `A banking security team has 200 normal card transactions (10 features) and very few labelled fraud examples. Train an Autoencoder solely on normal transactions so fraudulent transactions stand out via high reconstruction error.

Task:
1. Standardize using \`StandardScaler\` fit ONLY on normal transactions.
2. Build a symmetric bottleneck Autoencoder (\`10 -> 6 -> 3 -> 6 -> 10\`) trained on normal transactions.
3. Set threshold at the 95th percentile of normal training reconstruction MSE and report how many of the 10 frauds are flagged.`,
    starterCode: `import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.neural_network import MLPRegressor

np.random.seed(42)
z = np.random.normal(0, 1, (200, 3))
W = np.random.normal(0, 1, (3, 10))
X_normal = z @ W + np.random.normal(0, 0.1, (200, 10))
X_fraud = np.random.normal(4.0, 1.5, (10, 10))

# TODO: Fit StandardScaler on X_normal, train Autoencoder (10 -> 6 -> 3 -> 6 -> 10), flag anomalies
`,
    evaluationCriteria: [
      'Bottleneck architecture (10 -> 3 -> 10)',
      'Fraud Mean MSE >> Normal Mean MSE',
      'Frauds detected >= 8/10',
    ],
    hints: ['Use MLPRegressor(hidden_layer_sizes=(6, 3, 6), max_iter=500, random_state=42) or Keras Sequential.'],
    testCases: [
      { id: 'tc-1', description: 'Print Normal Mean MSE:', expectedOutput: 'Normal Mean MSE:', isHidden: false, check: { type: 'stdout_contains', value: 'Normal Mean MSE:' } },
      { id: 'tc-2', description: 'Print Fraud Mean MSE:', expectedOutput: 'Fraud Mean MSE:', isHidden: false, check: { type: 'stdout_contains', value: 'Fraud Mean MSE:' } },
      { id: 'tc-3', description: 'Detect all 10 frauds (10/10)', expectedOutput: 'Frauds detected: 10/10', isHidden: true, check: { type: 'stdout_contains', value: 'Frauds detected: 10/10' } },
    ],
  },
];
