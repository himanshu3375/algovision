import numpy as np 
from sklearn.model_selection import train_test_split 
from sklearn.linear_model import LogisticRegression 
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report 
from sklearn.datasets import make_classification 
# 1. Generate Synthetic Binary Classification Dataset 
X, y = make_classification(n_samples=200, n_features=4, n_informative=3,n_redundant=0, random_state=42) 
# 2. Train-Test Split (80% Train, 20% Test) 
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42) 
# 3. Model Training 
clf = LogisticRegression() 
clf.fit(X_train, y_train) 
# 4. Predictions & Evaluation 
y_pred = clf.predict(X_test) 
y_prob = clf.predict_proba(X_test)[:, 1] 
print("Accuracy Score:", accuracy_score(y_test, y_pred)) 
print(" Confusion Matrix: ", confusion_matrix(y_test, y_pred)) 
print(" Detailed Classification Report: ", classification_report(y_test, y_pred))