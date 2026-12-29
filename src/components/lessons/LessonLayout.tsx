'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Breadcrumb, BreadcrumbItem, Tag, ProgressBar } from '@carbon/react';
import { CheckmarkFilled, Locked, PlayFilledAlt, Time, Catalog } from '@carbon/icons-react';
import { LessonContent } from '@/types/lesson';
import { module1LessonList } from '@/data/lessons/module1';
import { module2LessonList } from '@/data/lessons/module2';
import { module3LessonList } from '@/data/lessons/module3';
import { module4LessonList } from '@/data/lessons/module4';
import { module5LessonList } from '@/data/lessons/module5';
import { useCourseProgress } from '@/context/CourseProgressContext';

import { LessonHero } from './LessonHero';
import { StorySection } from './StorySection';
import { ConceptSection } from './ConceptSection';
import { CodePlayground } from './CodePlayground';
import { CommonMistakes } from './CommonMistakes';
import { ThinkingApproach } from './ThinkingApproach';
import { InteractiveQuiz } from './InteractiveQuiz';
import { TopicSummary } from './TopicSummary';

// Topic 1.1 Interactives Suite
import { DataToDecisionTransformer } from './interactives/DataToDecisionTransformer';
import { LifecycleExplorer } from './interactives/LifecycleExplorer';
import { QuestionTypesExplorer } from './interactives/QuestionTypesExplorer';
import { RealWorldShowcase } from './interactives/RealWorldShowcase';
import { ThinkingChecklist } from './interactives/ThinkingChecklist';
import { DataScienceVenn } from './interactives/DataScienceVenn';

// Topic 1.2 Interactives Suite
import { DataTeamSimulator } from './interactives/DataTeamSimulator';
import { RolePipelineExplorer } from './interactives/RolePipelineExplorer';
import { ToolMatcher } from './interactives/ToolMatcher';
import { RoleToolMatrix } from './interactives/RoleToolMatrix';
import { BuildYourDataTeam } from './interactives/BuildYourDataTeam';

// Topic 1.3 Interactives Suite
import { VariableLab } from './interactives/VariableLab';
import { TypeDetective } from './interactives/TypeDetective';
import { TypeShiftTimeline } from './interactives/TypeShiftTimeline';
import { ConversionLab } from './interactives/ConversionLab';
import { NamingChecker } from './interactives/NamingChecker';
import { FromValueToDataset } from './interactives/FromValueToDataset';
import { StudentProfileBuilder } from './interactives/StudentProfileBuilder';

// Topic 1.4 Interactives Suite
import { ConditionChecker } from './interactives/ConditionChecker';
import { GradeDecisionTree } from './interactives/GradeDecisionTree';
import { BooleanPlayground } from './interactives/BooleanPlayground';
import { ForLoopVisualizer } from './interactives/ForLoopVisualizer';
import { RangeBuilder } from './interactives/RangeBuilder';
import { WhileLoopVisualizer } from './interactives/WhileLoopVisualizer';
import { BreakVsContinue } from './interactives/BreakVsContinue';
import { DryRunSimulator } from './interactives/DryRunSimulator';
import { AnalyzeTheClassChallenge } from './interactives/AnalyzeTheClassChallenge';

// Topic 1.5 Interactives Suite
import { FunctionAnatomy } from './interactives/FunctionAnatomy';
import { ParameterSlotMachine } from './interactives/ParameterSlotMachine';
import { PrintVsReturnLab } from './interactives/PrintVsReturnLab';
import { InteractiveFunctionBuilder } from './interactives/InteractiveFunctionBuilder';
import { DefaultParamPlayground } from './interactives/DefaultParamPlayground';
import { ArgumentOrderLab } from './interactives/ArgumentOrderLab';
import { ScopeVisualizer } from './interactives/ScopeVisualizer';
import { FunctionPipelineVisualizer } from './interactives/FunctionPipelineVisualizer';
import { DataScienceToolkitChallenge } from './interactives/DataScienceToolkitChallenge';

// Topic 1.6 Interactives Suite
import { CellTypeSorter } from './interactives/CellTypeSorter';
import { NotebookAnatomyExplorer } from './interactives/NotebookAnatomyExplorer';
import { ExecutionOrderLab } from './interactives/ExecutionOrderLab';
import { KernelStateVisualizer } from './interactives/KernelStateVisualizer';
import { JupyterSimulator } from './interactives/JupyterSimulator';
import { ReproducibilityLab } from './interactives/ReproducibilityLab';
import { NotebookDesignChallenge } from './interactives/NotebookDesignChallenge';

// Topic 1.7 Interactives Suite
import { ArrayBuilder } from './interactives/ArrayBuilder';
import { ArrayFactory } from './interactives/ArrayFactory';
import { IndexingSlicingLab } from './interactives/IndexingSlicingLab';
import { VectorMathLab } from './interactives/VectorMathLab';
import { AxisVisualizer } from './interactives/AxisVisualizer';
import { ReshapeLab } from './interactives/ReshapeLab';
import { NumpyPlayground } from './interactives/NumpyPlayground';
import { Module1FinalChallenge } from './interactives/Module1FinalChallenge';
import { NumpyVectorizationBenchmark } from './interactives/NumpyVectorizationBenchmark';

// Topic 2.1 Interactives Suite
import { ApiRestaurantAnalogy } from './interactives/ApiRestaurantAnalogy';
import { ApiRequestBuilder } from './interactives/ApiRequestBuilder';
import { JsonExplorer } from './interactives/JsonExplorer';
import { HttpStatusDetective } from './interactives/HttpStatusDetective';
import { BatchVsStreamingVisualizer } from './interactives/BatchVsStreamingVisualizer';
import { DataStreamSimulator } from './interactives/DataStreamSimulator';
import { ApiVsScrapingMatrix } from './interactives/ApiVsScrapingMatrix';
import { ApiDetectiveChallenge } from './interactives/ApiDetectiveChallenge';

// Topic 2.2 Interactives Suite
import { WebScrapingPipeline } from './interactives/WebScrapingPipeline';
import { HtmlVsRenderedVisualizer } from './interactives/HtmlVsRenderedVisualizer';
import { DomTreeExplorer } from './interactives/DomTreeExplorer';
import { ElementSelectorLab } from './interactives/ElementSelectorLab';
import { FindVsFindAllVisualizer } from './interactives/FindVsFindAllVisualizer';
import { TextVsAttributeExtractor } from './interactives/TextVsAttributeExtractor';
import { HtmlTableToDataframeVisualizer } from './interactives/HtmlTableToDataframeVisualizer';
import { StaticVsDynamicVisualizer } from './interactives/StaticVsDynamicVisualizer';
import { WebpageAnatomyExplorer } from './interactives/WebpageAnatomyExplorer';
import { WebScrapingSimulator } from './interactives/WebScrapingSimulator';
import { ResponsibleScrapingGuide } from './interactives/ResponsibleScrapingGuide';
import { WebDetectiveChallenge } from './interactives/WebDetectiveChallenge';

// Topic 2.3 Interactives Suite
import { DataTypeEverywhereExplorer } from './interactives/DataTypeEverywhereExplorer';
import { DiscreteVsContinuousLab } from './interactives/DiscreteVsContinuousLab';
import { NominalVsOrdinalLab } from './interactives/NominalVsOrdinalLab';
import { DataTypeDetective } from './interactives/DataTypeDetective';
import { DataSourceHierarchyMap } from './interactives/DataSourceHierarchyMap';
import { StructureDetective } from './interactives/StructureDetective';
import { SourceSelectionScenario } from './interactives/SourceSelectionScenario';
import { DataTypeSourceMatrix } from './interactives/DataTypeSourceMatrix';
import { RepresentationAndIdentifierLab } from './interactives/RepresentationAndIdentifierLab';
import { InteractiveDataDictionary } from './interactives/InteractiveDataDictionary';
import { DataTypeDecisionTree } from './interactives/DataTypeDecisionTree';
import { FoodDeliveryCaseStudy } from './interactives/FoodDeliveryCaseStudy';
import { DatasetDetectiveChallenge } from './interactives/DatasetDetectiveChallenge';

// Topic 2.4 Interactives Suite
import { ZeroVsMissingLab } from './interactives/ZeroVsMissingLab';
import { MissingnessMechanismsExplorer } from './interactives/MissingnessMechanismsExplorer';
import { MissingDataDetective } from './interactives/MissingDataDetective';
import { DropVsKeepExperiment } from './interactives/DropVsKeepExperiment';
import { MeanVsMedianPlayground } from './interactives/MeanVsMedianPlayground';
import { CategoricalAndSequentialImputationLab } from './interactives/CategoricalAndSequentialImputationLab';
import { ImputationStrategyDecisionTree } from './interactives/ImputationStrategyDecisionTree';
import { ObservedVsImputedVisualizer } from './interactives/ObservedVsImputedVisualizer';
import { StudentPerformanceCaseStudy } from './interactives/StudentPerformanceCaseStudy';
import { MissingDataChallenge } from './interactives/MissingDataChallenge';

// Topic 2.5 Interactives Suite
import { OutlierDetective } from './interactives/OutlierDetective';
import { OutlierVsErrorLab } from './interactives/OutlierVsErrorLab';
import { FiveNumberAndBoxPlotVisualizer } from './interactives/FiveNumberAndBoxPlotVisualizer';
import { IqrRuleVisualizer } from './interactives/IqrRuleVisualizer';
import { ZScoreVsIqrExplorer } from './interactives/ZScoreVsIqrExplorer';
import { OutlierPlayground } from './interactives/OutlierPlayground';
import { OutlierTreatmentSimulator } from './interactives/OutlierTreatmentSimulator';
import { SignalVsNoiseScenarios } from './interactives/SignalVsNoiseScenarios';
import { MultivariateOutlierLab } from './interactives/MultivariateOutlierLab';
import { OutlierInvestigationChecklist } from './interactives/OutlierInvestigationChecklist';
import { ECommerceCaseStudy } from './interactives/ECommerceCaseStudy';
import { OutlierDetectionChallenge } from './interactives/OutlierDetectionChallenge';

// Topic 2.6 Interactives Suite
import { FormattingDetective } from './interactives/FormattingDetective';
import { StringStandardizationLab } from './interactives/StringStandardizationLab';
import { CategoryStandardizerLab } from './interactives/CategoryStandardizerLab';
import { NumericAndCurrencyCleanerLab } from './interactives/NumericAndCurrencyCleanerLab';
import { DateParsingAndAmbiguityLab } from './interactives/DateParsingAndAmbiguityLab';
import { BooleanAndIdentifierLab } from './interactives/BooleanAndIdentifierLab';
import { DataTypeInspectorLab } from './interactives/DataTypeInspectorLab';
import { FormattingBeforeAfterLab } from './interactives/FormattingBeforeAfterLab';
import { FormattingPlayground } from './interactives/FormattingPlayground';
import { MinMaxNormalizationVisualizer } from './interactives/MinMaxNormalizationVisualizer';
import { MultiProblemEcommerceCaseStudy } from './interactives/MultiProblemEcommerceCaseStudy';
import { DataFormattingChallenge } from './interactives/DataFormattingChallenge';

// Topic 2.7 Interactives Suite
import { NumpyArrayRefresherLab } from './interactives/NumpyArrayRefresherLab';
import { NumpyAggregationAndAxisLab } from './interactives/NumpyAggregationAndAxisLab';
import { PandasSeriesVsDataframeLab } from './interactives/PandasSeriesVsDataframeLab';
import { PandasIndexingLocIlocLab } from './interactives/PandasIndexingLocIlocLab';
import { BooleanMaskAndFilteringLab } from './interactives/BooleanMaskAndFilteringLab';
import { ColumnTransformAndApplyLab } from './interactives/ColumnTransformAndApplyLab';
import { GroupByVisualizerLab } from './interactives/GroupByVisualizerLab';
import { MergeAndConcatVisualizerLab } from './interactives/MergeAndConcatVisualizerLab';
import { DataManipulationPlayground } from './interactives/DataManipulationPlayground';
import { EcommerceCaseStudyLab } from './interactives/EcommerceCaseStudyLab';
import { DataOperationsChallenge } from './interactives/DataOperationsChallenge';

// Topic 3.1 Interactives Suite
import { DataDetectiveHeroLab } from './interactives/DataDetectiveHeroLab';
import { PopulationVsSampleLab } from './interactives/PopulationVsSampleLab';
import { CountAndMissingnessLab } from './interactives/CountAndMissingnessLab';
import { MeanCalculatorAndBalanceLab } from './interactives/MeanCalculatorAndBalanceLab';
import { MedianAndModeLab } from './interactives/MedianAndModeLab';
import { OutlierTrapAndDecisionLab } from './interactives/OutlierTrapAndDecisionLab';
import { SpreadAndRangeLab } from './interactives/SpreadAndRangeLab';
import { VarianceStepVisualizer } from './interactives/VarianceStepVisualizer';
import { StandardDeviationComparisonLab } from './interactives/StandardDeviationComparisonLab';
import { PercentileAndQuartileRuler } from './interactives/PercentileAndQuartileRuler';
import { DescriptiveDashboard } from './interactives/DescriptiveDashboard';
import { DescribeBreakdownLab } from './interactives/DescribeBreakdownLab';
import { StatsDetectiveGame } from './interactives/StatsDetectiveGame';
import { StudentMarksCaseStudyLab } from './interactives/StudentMarksCaseStudyLab';
import { SalaryCaseStudyLab } from './interactives/SalaryCaseStudyLab';
import { DescriptiveStatsFinalChallenge } from './interactives/DescriptiveStatsFinalChallenge';
import { TransitionToDistributionsLab } from './interactives/TransitionToDistributionsLab';

// Topic 3.2 Interactives Suite
import {
  TwoClassroomsComparison,
  DistributionAnatomyExplorer,
  FrequencyTableBuilder,
  BinAssignmentExplorer,
  HistogramBuilder,
  DistributionShapeGallery,
  SkewnessPlayground,
  PeaksAndModalityExplorer,
  SpreadSimulator,
  OutlierVsLongTailExplorer,
  EmpiricalVsTheoreticalLab,
  NormalCurveExplorer,
  CumulativeFrequencyExplorer,
  PythonDistributionWalkthrough,
  DistributionDetectiveLab,
  RealWorldCaseStudiesLab,
  CampusPlacementChallenge,
  InterpretationCheckLab,
  DistributionsTopicSummary,
  TransitionToVisualizationLab,
} from './interactives/distributions';

// Topic 3.3 Interactives Suite
import {
  DataVisualizationMystery,
  WhyVisualizationMattersLab,
  MeetMatplotlibPlotBuilder,
  FigureAnatomyExplorer,
  LineChartTrendExplorer,
  BarChartBuilder,
  MatplotlibHistogramBuilder,
  ScatterPlotRelationshipExplorer,
  BoxPlotInspector,
  PieVsBarComparisonLab,
  ChartCustomizationStudio,
  SubplotLayoutBuilder,
  MeetSeabornComparisonLab,
  SeabornCountPlotLab,
  KdeSmoothnessExplorer,
  SeabornBoxPlotLab,
  ViolinPlotExplorer,
  ScatterWithHueLab,
  CorrelationHeatmapInspector,
  ChooseTheRightChartLab,
  FixTheChartLab,
  DataStorytellingLab,
  VisualizationStudio,
  VisualizationEcommerceCaseStudy,
  StudentEdaDashboardChallenge,
  VisualizationTopicSummary,
  TransitionToCorrelationLab,
} from './interactives/visualization';

// Topic 3.4 Interactives Suite
import {
  CorrelationDetective,
  RelationshipIdentifierLab,
  CorrelationScaleLab,
  StrengthComparatorLab,
  PerfectCorrelationVisualizer,
  PearsonCalculationMachine,
  ScatterRelationshipGallery,
  CorrelationPlayground,
  PearsonVsSpearmanComparisonLab,
  RankCorrelationBuilder,
  NonlinearRelationshipExplorer,
  OutlierImpactSimulator,
  CorrelationVsCausationLab,
  CorrelationMatrixExplorer,
  CorrelationHeatmapCellInspector,
  NumPyPandasCorrelationLab,
  MethodSelectionGuideLab,
  CorrelationFeatureAnalysisLab,
  RestaurantAnalyticsCaseStudy,
  StatisticsDetectiveChallenge,
  StudentSuccessChallenge,
  CorrelationTopicSummary,
  TransitionToCovarianceLab,
} from './interactives/correlation';

// Topics 3.5-3.11 Interactives Suite
import { CovarianceMatrixLab } from './interactives/module3completion/CovarianceMatrixLab';
import { FeatureAnalysisLab } from './interactives/module3completion/FeatureAnalysisLab';
import { ProbabilityDistributionLab } from './interactives/module3completion/ProbabilityDistributionLab';
import { HypothesisTestingLab } from './interactives/module3completion/HypothesisTestingLab';
import { AnovaLab } from './interactives/module3completion/AnovaLab';
import { ConfidenceIntervalLab } from './interactives/module3completion/ConfidenceIntervalLab';
import { StatisticalModellingLab } from './interactives/module3completion/StatisticalModellingLab';
import {
  T35Early1,
  T35Early2,
  T35Mid1,
  T35Mid2,
  T35Mid3,
  T35Mid4,
  T35Capstone,
  T35Summary,
  T36Early1,
  T36Early2,
  T36Mid1,
  T36Mid2,
  T36Mid3,
  T36Mid4,
  T36Capstone,
  T36Summary,
  T37Early1,
  T37Early2,
  T37Mid1,
  T37Mid2,
  T37Mid3,
  T37Mid4,
  T37Capstone,
  T37Summary,
  T38Early1,
  T38Early2,
  T38Mid1,
  T38Mid2,
  T38Mid3,
  T38Mid4,
  T38Capstone,
  T38Summary,
} from './interactives/module3completion/Topic35to38Visuals';
import {
  T39Early1,
  T39Early2,
  T39Mid1,
  T39Mid2,
  T39Mid3,
  T39Mid4,
  T39Capstone,
  T39Summary,
  T310Early1,
  T310Early2,
  T310Mid1,
  T310Mid2,
  T310Mid3,
  T310Mid4,
  T310Capstone,
  T310Summary,
  T311Early1,
  T311Early2,
  T311Mid1,
  T311Mid2,
  T311Mid3,
  T311Mid4,
  T311Capstone,
  T311Summary,
} from './interactives/module3completion/Topic39to311Visuals';
// Module 4: Time Series Interactives Suite
import {
  TimeSeriesVsCrossSectionCards,
  TimeSeriesExplorerLab,
  ComponentsAnatomyLab,
  SpuriousCorrelationDemo,
  TrendStationarityLab,
  AdfDecisionFlowLab,
  SlidingWindowAnimator,
  MovingAveragesLab,
  SmaVsEmaQuickCompare,
  ErrorCorrectionStepper,
  ExponentialSmoothingLab,
  SmoothingMethodSelector,
  AdditiveVsMultiplicativeLab,
  SeasonalityDecompositionLab,
  SeasonalAdjustmentDemo,
  LagShiftVisualizer,
  AutocorrelationLab,
  ArMaSignatureMatcher,
} from './interactives/time-series';
import { T41Extra1, T41Extra2, T41Extra3, T41Extra4, T41Extra5, T41Extra6, T41Extra7, T42Extra1, T42Extra2, T42Extra3, T42Extra4, T42Extra5, T42Extra6, T42Extra7 } from './interactives/time-series/Topic41to42Visuals';
import { T43Extra1, T43Extra2, T43Extra3, T43Extra4, T43Extra5, T43Extra6, T43Extra7, T44Extra1, T44Extra2, T44Extra3, T44Extra4, T44Extra5, T44Extra6, T44Extra7 } from './interactives/time-series/Topic43to44Visuals';
import { T45Extra1, T45Extra2, T45Extra3, T45Extra4, T45Extra5, T45Extra6, T45Extra7, T46Extra1, T46Extra2, T46Extra3, T46Extra4, T46Extra5, T46Extra6, T46Extra7 } from './interactives/time-series/Topic45to46Visuals';
// Module 5 (Tara half: Topics 5.1-5.3) animated teaching visuals — 10 blocks/topic
import { T51Early1, T51Early2, T51Mid1, T51Mid2, T51MainLab, T51Mid3, T51Mid4, T51PostCode, T51Capstone, T51Summary } from './interactives/regression/Topic51Visuals';
import { T52Early1, T52Early2, T52Mid1, T52Mid2, T52MainLab, T52Mid3, T52Mid4, T52PostCode, T52Capstone, T52Summary } from './interactives/regression/Topic52Visuals';
import { T53Early1, T53Early2, T53Mid1, T53Mid2, T53MainLab, T53Mid3, T53Mid4, T53PostCode, T53Capstone, T53Summary } from './interactives/regression/Topic53Visuals';
import { TrainTestSplitAnimator, PolynomialOverfitLab, TrainTestCurveCrossingLab, BiasVarianceDartboardLab, BiasVarianceDecompLab, KFoldRotationLab, DataLeakageTrapLab, LearningCurveSimulator, RegularizationShrinkageLab, OverfitDetectiveChecklist } from './interactives/module5/Topic54Visuals';
import { PredictionLineBuilder, ResidualAnatomyVisualizer, ResidualMorphGallery, NormalityQQPlotLab, LeverageAndOutlierLab, RSquaredDecompositionLab, AdjRSquaredPenaltyLab, CoefficientInterpreterLab, ConfidenceVsPredictionBandLab, ErrorMetricsComparatorLab } from './interactives/module5/Topic55Visuals';
import { SklearnApiLifecycleLab, XyShapeValidatorLab, FitTransformVsTransformLab, PipelineAssemblerLab, ColumnTransformerRouterLab, EstimatorSwapLab, HyperparameterGridExplorer, ModelPersistenceFlowLab, ScoringMetricsSwitchLab, SklearnEstimatorCheatSheet } from './interactives/module5/Topic56Visuals';
// Module 2 Visual Summaries
import { Topic21Summary, Topic22Summary, Topic23Summary, Topic24Summary, Topic25Summary, Topic26Summary, Topic27Summary } from './interactives/module2/TopicSummaries';

export function LessonLayout({ lesson }: { lesson: LessonContent }) {
  const pathname = usePathname();
  const { isTopicCompleted, modules } = useCourseProgress();
  const activeModule = modules.find((m) => m.id === lesson.moduleId);

  const isTopic1_1 = lesson.id === 'm1-t1' || lesson.slug === 'data-science-introduction';
  const isTopic1_2 = lesson.id === 'm1-t2' || lesson.slug === 'roles-and-tools-in-data-science';
  const isTopic1_3 = lesson.id === 'm1-t3' || lesson.slug === 'python-refresher-variables';
  const isTopic1_4 = lesson.id === 'm1-t4' || lesson.slug === 'control-structures';
  const isTopic1_5 = lesson.id === 'm1-t5' || lesson.slug === 'functions-and-modularity';
  const isTopic1_6 = lesson.id === 'm1-t6' || lesson.slug === 'introduction-to-jupyter-notebook';
  const isTopic1_7 = lesson.id === 'm1-t7' || lesson.slug === 'numpy-basics-and-vectorization';
  const isTopic2_1 = lesson.id === 'm2-t1' || lesson.slug === 'apis-and-data-streams';
  const isTopic2_2 = lesson.id === 'm2-t2' || lesson.slug === 'web-scraping-and-parsing';
  const isTopic2_3 = lesson.id === 'm2-t3' || lesson.slug === 'data-types-and-sources';
  const isTopic2_4 = lesson.id === 'm2-t4' || lesson.slug === 'missing-data-imputation';
  const isTopic2_5 = lesson.id === 'm2-t5' || lesson.slug === 'outliers-detection-and-treatment';
  const isTopic2_6 = lesson.id === 'm2-t6' || lesson.slug === 'data-formatting-and-normalization';
  const isTopic2_7 = lesson.id === 'm2-t7' || lesson.slug === 'numpy-and-pandas-operations';
  const isTopic3_1 = lesson.id === 'm3-t1' || lesson.slug === 'descriptive-statistics';
  const isTopic3_2 = lesson.id === 'm3-t2' || lesson.slug === 'distributions' || lesson.slug === 'distributions-and-skewness';
  const isTopic3_3 =
    lesson.id === 'm3-t3' ||
    lesson.slug === 'data-visualization' ||
    lesson.slug === 'data-visualization-and-chart-selection' ||
    lesson.slug === 'visualization';
  const isTopic3_4 =
    lesson.id === 'm3-t4' ||
    lesson.slug === 'correlation' ||
    lesson.slug === 'correlation-and-multicollinearity' ||
    lesson.slug === 'topic-4';
  const isTopic3_5 = lesson.id === 'm3-t5' || lesson.slug === 'covariance-matrices';
  const isTopic3_6 = lesson.id === 'm3-t6' || lesson.slug === 'feature-analysis';
  const isTopic3_7 = lesson.id === 'm3-t7' || lesson.slug === 'probability-distributions';
  const isTopic3_8 = lesson.id === 'm3-t8' || lesson.slug === 'hypothesis-testing';
  const isTopic3_9 = lesson.id === 'm3-t9' || lesson.slug === 'anova';
  const isTopic3_10 = lesson.id === 'm3-t10' || lesson.slug === 'confidence-intervals-and-p-values';
  const isTopic3_11 = lesson.id === 'm3-t11' || lesson.slug === 'statistical-modelling';
  const isTopic4_1 = lesson.id === 'm4-t1' || lesson.slug === 'introduction-to-time-series';
  const isTopic4_2 = lesson.id === 'm4-t2' || lesson.slug === 'trends-and-stationarity';
  const isTopic4_3 =
    lesson.id === 'm4-t3' ||
    lesson.slug === 'moving-averages' ||
    lesson.slug === 'moving-averages-sma-ema';
  const isTopic4_4 = lesson.id === 'm4-t4' || lesson.slug === 'exponential-smoothing';
  const isTopic4_5 = lesson.id === 'm4-t5' || lesson.slug === 'seasonality-and-cycle-analysis';
  const isTopic4_6 =
    lesson.id === 'm4-t6' ||
    lesson.slug === 'autocorrelation-acf-pacf' ||
    lesson.slug === 'autocorrelation-and-acf-pacf';
  const isTopic5_1 = lesson.id === 'm5-t1' || lesson.slug === 'linear-regression-theory-and-loss';
  const isTopic5_2 = lesson.id === 'm5-t2' || lesson.slug === 'multiple-linear-regression';
  const isTopic5_3 = lesson.id === 'm5-t3' || lesson.slug === 'feature-scaling-and-standardization';
  const isTopic5_4 = lesson.id === 'm5-t4' || lesson.slug === 'model-training-and-overfitting';
  const isTopic5_5 = lesson.id === 'm5-t5' || lesson.slug === 'prediction-residuals-and-interpretation';
  const isTopic5_6 = lesson.id === 'm5-t6' || lesson.slug === 'introduction-to-scikit-learn';

  const renderInteractiveBlock = () => {
    switch (lesson.interactiveType) {
      case 'venn':
        return <DataScienceVenn />;
      case 'role-matrix':
      case 'variable-memory':
      case 'execution-flow':
      case 'function-transformer':
      case 'jupyter-runner':
      case 'numpy-benchmark':
        // For custom multi-step topics we render modular interactives in the stream
        return null;
      default:
        return null;
    }
  };

  return (
    <div style={{ background: 'var(--ds-bg-core)', minHeight: '100vh', padding: '2rem 0' }}>
      <div className="ds-container">
        {/* Breadcrumb Navigation */}
        <div style={{ marginBottom: '1.5rem' }}>
          <Breadcrumb noTrailingSlash aria-label="Topic Navigation">
            <BreadcrumbItem>
              <Link href="/">Dashboard</Link>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <Link href={`/modules/${lesson.moduleId}`}>
                {lesson.moduleId === 'module-5'
                  ? 'Module 5: Linear Regression and Model Building'
                  : lesson.moduleId === 'module-4'
                  ? 'Module 4: Time Series and Trend Analysis'
                  : lesson.moduleId === 'module-3'
                  ? 'Module 3: Exploratory Data Analysis'
                  : lesson.moduleId === 'module-2'
                  ? 'Module 2: Data Collection'
                  : 'Module 1: Introduction'}
              </Link>
            </BreadcrumbItem>
            <BreadcrumbItem isCurrentPage>
              Topic {lesson.topicNumber}
            </BreadcrumbItem>
          </Breadcrumb>
        </div>

        {/* 2-Column Layout: Sidebar + Lesson Body */}
        <div className="ds-lesson-layout-grid">
          {/* Main Lesson Content Stream */}
          <div style={{ minWidth: 0 }}>
            <LessonHero lesson={lesson} />
            <StorySection hook={lesson.hook} />

            {/* Topics 3.5-3.11 Early Interactives */}
            {isTopic3_5 && <T35Early1 />}
            {isTopic3_5 && <T35Early2 />}
            {isTopic3_6 && <T36Early1 />}
            {isTopic3_6 && <T36Early2 />}
            {isTopic3_7 && <T37Early1 />}
            {isTopic3_7 && <T37Early2 />}
            {isTopic3_8 && <T38Early1 />}
            {isTopic3_8 && <T38Early2 />}
            {isTopic3_9 && <T39Early1 />}
            {isTopic3_9 && <T39Early2 />}
            {isTopic3_10 && <T310Early1 />}
            {isTopic3_10 && <T310Early2 />}
            {isTopic3_11 && <T311Early1 />}
            {isTopic3_11 && <T311Early2 />}

            {/* Topic 3.1 Early Interactives: Data Detective & Population vs Sample & Count */}
            {isTopic3_1 && <DataDetectiveHeroLab />}
            {isTopic3_1 && <PopulationVsSampleLab />}
            {isTopic3_1 && <CountAndMissingnessLab />}

            {/* Topic 3.2 Early Interactives: Mystery of Two Classrooms & Distribution Anatomy */}
            {isTopic3_2 && <TwoClassroomsComparison />}
            {isTopic3_2 && <DistributionAnatomyExplorer />}

            {/* Topic 3.3 Early Interactives: Visualization Mystery, Why Visualization Matters, Meet Matplotlib & Figure Anatomy */}
            {isTopic3_3 && <DataVisualizationMystery />}
            {isTopic3_3 && <WhyVisualizationMattersLab />}
            {isTopic3_3 && <MeetMatplotlibPlotBuilder />}
            {isTopic3_3 && <FigureAnatomyExplorer />}

            {/* Topic 3.4 Early Interactives: Correlation Detective, Relationship Identifier, Scale, Strength Comparator & Perfect Correlation */}
            {isTopic3_4 && <CorrelationDetective />}
            {isTopic3_4 && <RelationshipIdentifierLab />}
            {isTopic3_4 && <CorrelationScaleLab />}
            {isTopic3_4 && <StrengthComparatorLab />}
            {isTopic3_4 && <PerfectCorrelationVisualizer />}

            {/* Module 4 Early Visual & Animated Openers (before ConceptSection) */}
            {isTopic4_1 && <TimeSeriesVsCrossSectionCards />}
            {isTopic4_2 && <SpuriousCorrelationDemo />}
            {isTopic4_3 && <SlidingWindowAnimator />}
            {isTopic4_4 && <ErrorCorrectionStepper />}
            {isTopic4_5 && <AdditiveVsMultiplicativeLab />}
            {isTopic4_6 && <LagShiftVisualizer />}
            {/* Module 4 Early Animated Teaching Visuals (density fix: 10 blocks/topic) */}
            {isTopic4_1 && <T41Extra1 />}
            {isTopic4_1 && <T41Extra2 />}
            {isTopic4_2 && <T42Extra1 />}
            {isTopic4_2 && <T42Extra2 />}
            {isTopic4_3 && <T43Extra1 />}
            {isTopic4_3 && <T43Extra2 />}
            {isTopic4_4 && <T44Extra1 />}
            {isTopic4_4 && <T44Extra2 />}
            {isTopic4_5 && <T45Extra1 />}
            {isTopic4_5 && <T45Extra2 />}
            {isTopic4_6 && <T46Extra1 />}
            {isTopic4_6 && <T46Extra2 />}
            {/* Module 5 Early Animated Teaching Visuals */}
            {isTopic5_1 && <T51Early1 />}
            {isTopic5_1 && <T51Early2 />}
            {isTopic5_2 && <T52Early1 />}
            {isTopic5_2 && <T52Early2 />}
            {isTopic5_3 && <T53Early1 />}
            {isTopic5_3 && <T53Early2 />}
            {isTopic5_4 && <TrainTestSplitAnimator />}
            {isTopic5_4 && <PolynomialOverfitLab />}
            {isTopic5_5 && <PredictionLineBuilder />}
            {isTopic5_5 && <ResidualAnatomyVisualizer />}
            {isTopic5_6 && <SklearnApiLifecycleLab />}
            {isTopic5_6 && <XyShapeValidatorLab />}

            {/* Topic 2.1 Interactive 1: The Restaurant Analogy */}
            {isTopic2_1 && <ApiRestaurantAnalogy />}

            {/* Topic 2.2 Interactive 1: HTML vs What You See */}
            {isTopic2_2 && <HtmlVsRenderedVisualizer />}

            {/* Topic 2.3 Interactive 1: Data is Everywhere */}
            {isTopic2_3 && <DataTypeEverywhereExplorer />}

            {/* Topic 2.4 Interactive 1: Zero vs Missing Lab */}
            {isTopic2_4 && <ZeroVsMissingLab />}

            {/* Topic 2.5 Interactive 1: Outlier Detective */}
            {isTopic2_5 && <OutlierDetective />}

            {/* Topic 2.6 Interactive 1: Formatting Detective */}
            {isTopic2_6 && <FormattingDetective />}

            {/* Topic 2.7 Interactive 1: NumPy Array Refresher & Vectorization */}
            {isTopic2_7 && <NumpyArrayRefresherLab />}

            {/* Topic 1.1 Interactive 1: Data -> Info -> Insight -> Decision */}
            {isTopic1_1 && <DataToDecisionTransformer />}

            {/* Topic 1.2 Interactive 1: Data Team Simulator */}
            {isTopic1_2 && <DataTeamSimulator />}

            {/* Topic 1.3 Interactive 1: Variable Lab */}
            {isTopic1_3 && <VariableLab />}

            {/* Topic 1.4 Interactive 1: Condition Checker */}
            {isTopic1_4 && <ConditionChecker />}

            {/* Topic 1.5 Interactive 1: Function Anatomy Explorer */}
            {isTopic1_5 && <FunctionAnatomy />}

            {/* Topic 1.6 Interactive 1: Cell Type Sorter (Code vs Markdown) */}
            {isTopic1_6 && <CellTypeSorter />}

            {/* Topic 1.7 Interactive 1: Array Builder (1D vs 2D ndarray) */}
            {isTopic1_7 && <ArrayBuilder />}

            <ConceptSection
              coreConcept={lesson.coreConcept}
              technicalExplanation={lesson.technicalExplanation}
            />

            {/* Default Interactive Block */}
            {renderInteractiveBlock()}

            {/* Topic 2.1 Interactives Suite */}
            {isTopic2_1 && <ApiRequestBuilder />}
            {isTopic2_1 && <JsonExplorer />}
            {isTopic2_1 && <HttpStatusDetective />}
            {isTopic2_1 && <BatchVsStreamingVisualizer />}
            {isTopic2_1 && <DataStreamSimulator />}
            {isTopic2_1 && <ApiVsScrapingMatrix />}

            {/* Topic 2.2 Interactives Suite */}
            {isTopic2_2 && <WebScrapingPipeline />}
            {isTopic2_2 && <DomTreeExplorer />}
            {isTopic2_2 && <ElementSelectorLab />}
            {isTopic2_2 && <FindVsFindAllVisualizer />}
            {isTopic2_2 && <TextVsAttributeExtractor />}
            {isTopic2_2 && <HtmlTableToDataframeVisualizer />}
            {isTopic2_2 && <StaticVsDynamicVisualizer />}
            {isTopic2_2 && <WebpageAnatomyExplorer />}
            {isTopic2_2 && <WebScrapingSimulator />}
            {isTopic2_2 && <ResponsibleScrapingGuide />}

            {/* Topic 2.3 Interactives Suite */}
            {isTopic2_3 && <DiscreteVsContinuousLab />}
            {isTopic2_3 && <NominalVsOrdinalLab />}
            {isTopic2_3 && <DataTypeDetective />}
            {isTopic2_3 && <DataSourceHierarchyMap />}
            {isTopic2_3 && <StructureDetective />}
            {isTopic2_3 && <SourceSelectionScenario />}
            {isTopic2_3 && <DataTypeSourceMatrix />}
            {isTopic2_3 && <RepresentationAndIdentifierLab />}
            {isTopic2_3 && <InteractiveDataDictionary />}
            {isTopic2_3 && <DataTypeDecisionTree />}
            {isTopic2_3 && <FoodDeliveryCaseStudy />}

            {/* Topic 2.4 Interactives Suite */}
            {isTopic2_4 && <MissingnessMechanismsExplorer />}
            {isTopic2_4 && <MissingDataDetective />}
            {isTopic2_4 && <DropVsKeepExperiment />}
            {isTopic2_4 && <MeanVsMedianPlayground />}
            {isTopic2_4 && <CategoricalAndSequentialImputationLab />}
            {isTopic2_4 && <ImputationStrategyDecisionTree />}
            {isTopic2_4 && <ObservedVsImputedVisualizer />}
            {isTopic2_4 && <StudentPerformanceCaseStudy />}

            {/* Topic 2.5 Interactives Suite */}
            {isTopic2_5 && <OutlierVsErrorLab />}
            {isTopic2_5 && <FiveNumberAndBoxPlotVisualizer />}
            {isTopic2_5 && <IqrRuleVisualizer />}
            {isTopic2_5 && <ZScoreVsIqrExplorer />}
            {isTopic2_5 && <OutlierPlayground />}
            {isTopic2_5 && <OutlierTreatmentSimulator />}
            {isTopic2_5 && <SignalVsNoiseScenarios />}
            {isTopic2_5 && <MultivariateOutlierLab />}
            {isTopic2_5 && <OutlierInvestigationChecklist />}
            {isTopic2_5 && <ECommerceCaseStudy />}

            {/* Topic 2.6 Interactives Suite */}
            {isTopic2_6 && <StringStandardizationLab />}
            {isTopic2_6 && <CategoryStandardizerLab />}
            {isTopic2_6 && <NumericAndCurrencyCleanerLab />}
            {isTopic2_6 && <DateParsingAndAmbiguityLab />}
            {isTopic2_6 && <BooleanAndIdentifierLab />}
            {isTopic2_6 && <DataTypeInspectorLab />}
            {isTopic2_6 && <FormattingBeforeAfterLab />}
            {isTopic2_6 && <FormattingPlayground />}
            {isTopic2_6 && <MinMaxNormalizationVisualizer />}
            {isTopic2_6 && <MultiProblemEcommerceCaseStudy />}

            {/* Topic 2.7 Interactives Suite */}
            {isTopic2_7 && <NumpyAggregationAndAxisLab />}
            {isTopic2_7 && <PandasSeriesVsDataframeLab />}
            {isTopic2_7 && <PandasIndexingLocIlocLab />}
            {isTopic2_7 && <BooleanMaskAndFilteringLab />}
            {isTopic2_7 && <ColumnTransformAndApplyLab />}
            {isTopic2_7 && <GroupByVisualizerLab />}
            {isTopic2_7 && <MergeAndConcatVisualizerLab />}
            {isTopic2_7 && <DataManipulationPlayground />}
            {isTopic2_7 && <EcommerceCaseStudyLab />}

            {/* Topic 3.1 Interactives Suite */}
            {isTopic3_1 && <MeanCalculatorAndBalanceLab />}
            {isTopic3_1 && <MedianAndModeLab />}
            {isTopic3_1 && <OutlierTrapAndDecisionLab />}
            {isTopic3_1 && <SpreadAndRangeLab />}
            {isTopic3_1 && <VarianceStepVisualizer />}
            {isTopic3_1 && <StandardDeviationComparisonLab />}
            {isTopic3_1 && <PercentileAndQuartileRuler />}
            {isTopic3_1 && <DescriptiveDashboard />}
            {isTopic3_1 && <DescribeBreakdownLab />}
            {isTopic3_1 && <StatsDetectiveGame />}
            {isTopic3_1 && <StudentMarksCaseStudyLab />}
            {isTopic3_1 && <SalaryCaseStudyLab />}

            {/* Topic 3.2 Interactives Suite */}
            {isTopic3_2 && <FrequencyTableBuilder />}
            {isTopic3_2 && <BinAssignmentExplorer />}
            {isTopic3_2 && <HistogramBuilder />}
            {isTopic3_2 && <DistributionShapeGallery />}
            {isTopic3_2 && <SkewnessPlayground />}
            {isTopic3_2 && <PeaksAndModalityExplorer />}
            {isTopic3_2 && <SpreadSimulator />}
            {isTopic3_2 && <OutlierVsLongTailExplorer />}
            {isTopic3_2 && <EmpiricalVsTheoreticalLab />}
            {isTopic3_2 && <NormalCurveExplorer />}
            {isTopic3_2 && <CumulativeFrequencyExplorer />}
            {isTopic3_2 && <PythonDistributionWalkthrough />}
            {isTopic3_2 && <DistributionDetectiveLab />}
            {isTopic3_2 && <RealWorldCaseStudiesLab />}

            {/* Topic 3.3 Core Interactives Suite */}
            {isTopic3_3 && <LineChartTrendExplorer />}
            {isTopic3_3 && <BarChartBuilder />}
            {isTopic3_3 && <MatplotlibHistogramBuilder />}
            {isTopic3_3 && <ScatterPlotRelationshipExplorer />}
            {isTopic3_3 && <BoxPlotInspector />}
            {isTopic3_3 && <PieVsBarComparisonLab />}
            {isTopic3_3 && <ChartCustomizationStudio />}
            {isTopic3_3 && <SubplotLayoutBuilder />}
            {isTopic3_3 && <MeetSeabornComparisonLab />}
            {isTopic3_3 && <SeabornCountPlotLab />}
            {isTopic3_3 && <KdeSmoothnessExplorer />}
            {isTopic3_3 && <SeabornBoxPlotLab />}
            {isTopic3_3 && <ViolinPlotExplorer />}
            {isTopic3_3 && <ScatterWithHueLab />}
            {isTopic3_3 && <CorrelationHeatmapInspector />}
            {isTopic3_3 && <ChooseTheRightChartLab />}
            {isTopic3_3 && <FixTheChartLab />}
            {isTopic3_3 && <DataStorytellingLab />}
            {isTopic3_3 && <VisualizationStudio />}
            {isTopic3_3 && <VisualizationEcommerceCaseStudy />}

            {/* Topic 3.4 Core Interactives Suite */}
            {isTopic3_4 && <PearsonCalculationMachine />}
            {isTopic3_4 && <ScatterRelationshipGallery />}
            {isTopic3_4 && <CorrelationPlayground />}
            {isTopic3_4 && <PearsonVsSpearmanComparisonLab />}
            {isTopic3_4 && <RankCorrelationBuilder />}
            {isTopic3_4 && <NonlinearRelationshipExplorer />}
            {isTopic3_4 && <OutlierImpactSimulator />}
            {isTopic3_4 && <CorrelationVsCausationLab />}
            {isTopic3_4 && <CorrelationMatrixExplorer />}
            {isTopic3_4 && <CorrelationHeatmapCellInspector />}
            {isTopic3_4 && <NumPyPandasCorrelationLab />}
            {isTopic3_4 && <MethodSelectionGuideLab />}
            {isTopic3_4 && <CorrelationFeatureAnalysisLab />}
            {isTopic3_4 && <RestaurantAnalyticsCaseStudy />}
            {isTopic3_4 && <StatisticsDetectiveChallenge />}

            {/* Topic 3.5 Interactives Suite */}
            {isTopic3_5 && <T35Mid1 />}
            {isTopic3_5 && <T35Mid2 />}
            {isTopic3_5 && <CovarianceMatrixLab />}
            {isTopic3_5 && <T35Mid3 />}
            {isTopic3_5 && <T35Mid4 />}
            {isTopic3_5 && <CorrelationMatrixExplorer />}
            {/* Topic 3.6 Interactives Suite */}
            {isTopic3_6 && <T36Mid1 />}
            {isTopic3_6 && <T36Mid2 />}
            {isTopic3_6 && <FeatureAnalysisLab />}
            {isTopic3_6 && <T36Mid3 />}
            {isTopic3_6 && <T36Mid4 />}
            {isTopic3_6 && <CorrelationFeatureAnalysisLab />}
            {/* Topic 3.7 Interactives Suite */}
            {isTopic3_7 && <T37Mid1 />}
            {isTopic3_7 && <T37Mid2 />}
            {isTopic3_7 && <ProbabilityDistributionLab />}
            {isTopic3_7 && <T37Mid3 />}
            {isTopic3_7 && <T37Mid4 />}
            {isTopic3_7 && <EmpiricalVsTheoreticalLab />}
            {isTopic3_7 && <NormalCurveExplorer />}
            {/* Topic 3.8 Interactives Suite */}
            {isTopic3_8 && <T38Mid1 />}
            {isTopic3_8 && <T38Mid2 />}
            {isTopic3_8 && <HypothesisTestingLab />}
            {isTopic3_8 && <T38Mid3 />}
            {isTopic3_8 && <T38Mid4 />}
            {isTopic3_8 && <PopulationVsSampleLab />}
            {/* Topic 3.9 Interactives Suite */}
            {isTopic3_9 && <T39Mid1 />}
            {isTopic3_9 && <T39Mid2 />}
            {isTopic3_9 && <AnovaLab />}
            {isTopic3_9 && <T39Mid3 />}
            {isTopic3_9 && <T39Mid4 />}
            {isTopic3_9 && <FiveNumberAndBoxPlotVisualizer />}
            {/* Topic 3.10 Interactives Suite */}
            {isTopic3_10 && <T310Mid1 />}
            {isTopic3_10 && <T310Mid2 />}
            {isTopic3_10 && <ConfidenceIntervalLab />}
            {isTopic3_10 && <T310Mid3 />}
            {isTopic3_10 && <T310Mid4 />}
            {isTopic3_10 && <PercentileAndQuartileRuler />}
            {/* Topic 3.11 Interactives Suite */}
            {isTopic3_11 && <T311Mid1 />}
            {isTopic3_11 && <T311Mid2 />}
            {isTopic3_11 && <StatisticalModellingLab />}
            {isTopic3_11 && <T311Mid3 />}
            {isTopic3_11 && <T311Mid4 />}
            {isTopic3_11 && <ScatterPlotRelationshipExplorer />}
            {/* Module 4 Core Interactive Labs (after ConceptSection) */}
            {isTopic4_1 && <TimeSeriesExplorerLab />}
            {isTopic4_2 && <TrendStationarityLab />}
            {isTopic4_3 && <MovingAveragesLab />}
            {isTopic4_4 && <ExponentialSmoothingLab />}
            {isTopic4_5 && <SeasonalityDecompositionLab />}
            {isTopic4_6 && <AutocorrelationLab />}
            {/* Module 4 Core Animated Teaching Visuals (density fix: 10 blocks/topic) */}
            {isTopic4_1 && <T41Extra3 />}
            {isTopic4_1 && <T41Extra4 />}
            {isTopic4_1 && <T41Extra5 />}
            {isTopic4_2 && <T42Extra3 />}
            {isTopic4_2 && <T42Extra4 />}
            {isTopic4_2 && <T42Extra5 />}
            {isTopic4_3 && <T43Extra3 />}
            {isTopic4_3 && <T43Extra4 />}
            {isTopic4_3 && <T43Extra5 />}
            {isTopic4_4 && <T44Extra3 />}
            {isTopic4_4 && <T44Extra4 />}
            {isTopic4_4 && <T44Extra5 />}
            {isTopic4_5 && <T45Extra3 />}
            {isTopic4_5 && <T45Extra4 />}
            {isTopic4_5 && <T45Extra5 />}
            {isTopic4_6 && <T46Extra3 />}
            {isTopic4_6 && <T46Extra4 />}
            {isTopic4_6 && <T46Extra5 />}
            {/* Module 5 Core Interactive Suite */}
            {isTopic5_1 && <T51Mid1 />}
            {isTopic5_1 && <T51Mid2 />}
            {isTopic5_1 && <T51MainLab />}
            {isTopic5_1 && <T51Mid3 />}
            {isTopic5_1 && <T51Mid4 />}
            {isTopic5_2 && <T52Mid1 />}
            {isTopic5_2 && <T52Mid2 />}
            {isTopic5_2 && <T52MainLab />}
            {isTopic5_2 && <T52Mid3 />}
            {isTopic5_2 && <T52Mid4 />}
            {isTopic5_3 && <T53Mid1 />}
            {isTopic5_3 && <T53Mid2 />}
            {isTopic5_3 && <T53MainLab />}
            {isTopic5_3 && <T53Mid3 />}
            {isTopic5_3 && <T53Mid4 />}
            {isTopic5_4 && <TrainTestCurveCrossingLab />}
            {isTopic5_4 && <BiasVarianceDartboardLab />}
            {isTopic5_4 && <BiasVarianceDecompLab />}
            {isTopic5_4 && <KFoldRotationLab />}
            {isTopic5_4 && <DataLeakageTrapLab />}
            {isTopic5_5 && <ResidualMorphGallery />}
            {isTopic5_5 && <NormalityQQPlotLab />}
            {isTopic5_5 && <LeverageAndOutlierLab />}
            {isTopic5_5 && <RSquaredDecompositionLab />}
            {isTopic5_5 && <AdjRSquaredPenaltyLab />}
            {isTopic5_6 && <FitTransformVsTransformLab />}
            {isTopic5_6 && <PipelineAssemblerLab />}
            {isTopic5_6 && <ColumnTransformerRouterLab />}
            {isTopic5_6 && <EstimatorSwapLab />}
            {isTopic5_6 && <HyperparameterGridExplorer />}

            {/* Topic 1.1 Interactive 2: 9-Stage Iterative Lifecycle */}
            {isTopic1_1 && <LifecycleExplorer />}

            {/* Topic 1.2 Interactive 2: Role Pipeline Explorer */}
            {isTopic1_2 && <RolePipelineExplorer />}

            {/* Topic 1.3 Interactive 2: Type Detective */}
            {isTopic1_3 && <TypeDetective />}

            {/* Topic 1.4 Interactive 2: Grade Decision Playground (if/elif/else tree) */}
            {isTopic1_4 && <GradeDecisionTree />}

            {/* Topic 1.5 Interactive 2: Parameter Slot Machine */}
            {isTopic1_5 && <ParameterSlotMachine />}

            {/* Topic 1.6 Interactive 2: Notebook Anatomy Explorer */}
            {isTopic1_6 && <NotebookAnatomyExplorer />}

            {/* Topic 1.7 Interactive 2: Array Creation Factory */}
            {isTopic1_7 && <ArrayFactory />}

            {/* Topic 1.1 Interactive 3: 4 Types of Questions */}
            {isTopic1_1 && <QuestionTypesExplorer />}

            {/* Topic 1.2 Interactive 3: Tool Matcher */}
            {isTopic1_2 && <ToolMatcher />}

            {/* Topic 1.3 Interactive 3: Dynamic Typing Timeline */}
            {isTopic1_3 && <TypeShiftTimeline />}

            {/* Topic 1.4 Interactive 3: Boolean Logic & Short-Circuit Explorer */}
            {isTopic1_4 && <BooleanPlayground />}

            {/* Topic 1.5 Interactive 3: print() vs return Lab */}
            {isTopic1_5 && <PrintVsReturnLab />}

            {/* Topic 1.6 Interactive 3: Execution Order Lab */}
            {isTopic1_6 && <ExecutionOrderLab />}

            {/* Topic 1.7 Interactive 3: Indexing & Slicing Explorer */}
            {isTopic1_7 && <IndexingSlicingLab />}

            {/* Topic 1.1 Interactive 4: Real World Ecosystem */}
            {isTopic1_1 && <RealWorldShowcase />}

            {/* Topic 1.2 Interactive 4: Role + Tool Connection Matrix */}
            {isTopic1_2 && <RoleToolMatrix />}

            {/* Topic 1.3 Interactive 4: Type Conversion Workbench */}
            {isTopic1_3 && <ConversionLab />}

            {/* Topic 1.4 Interactive 4: For Loop Iterator Visualizer */}
            {isTopic1_4 && <ForLoopVisualizer />}

            {/* Topic 1.5 Interactive 4: Interactive Function Builder */}
            {isTopic1_5 && <InteractiveFunctionBuilder />}

            {/* Topic 1.6 Interactive 4: Kernel State Visualizer */}
            {isTopic1_6 && <KernelStateVisualizer />}

            {/* Topic 1.7 Interactive 4: Vectorized Math & Broadcasting */}
            {isTopic1_7 && <VectorMathLab />}

            {/* Topic 1.3 Interactive 5: Python Naming Checker */}
            {isTopic1_3 && <NamingChecker />}

            {/* Topic 1.4 Interactive 5: range() Sequence Generator */}
            {isTopic1_4 && <RangeBuilder />}

            {/* Topic 1.5 Interactive 5: Default Parameter Playground */}
            {isTopic1_5 && <DefaultParamPlayground />}

            {/* Topic 1.6 Interactive 5: Jupyter Primary Simulator */}
            {isTopic1_6 && <JupyterSimulator />}

            {/* Topic 1.7 Interactive 5: Understanding Axis (0 vs 1) */}
            {isTopic1_7 && <AxisVisualizer />}

            {/* Topic 1.4 Interactive 6: While Loop Simulator */}
            {isTopic1_4 && <WhileLoopVisualizer />}

            {/* Topic 1.5 Interactive 6: Positional vs Keyword Argument Mapper */}
            {isTopic1_5 && <ArgumentOrderLab />}

            {/* Topic 1.6 Interactive 6: Reproducibility Lab */}
            {isTopic1_6 && <ReproducibilityLab />}

            {/* Topic 1.7 Interactive 6: Reshape Lab */}
            {isTopic1_7 && <ReshapeLab />}

            {/* Topic 1.4 Interactive 7: Break vs Continue Playground */}
            {isTopic1_4 && <BreakVsContinue />}

            {/* Topic 1.5 Interactive 7: Scope Visualizer */}
            {isTopic1_5 && <ScopeVisualizer />}

            {/* Topic 1.7 Interactive 7: Vectorization Speed Benchmark */}
            {isTopic1_7 && <NumpyVectorizationBenchmark />}

            {/* Code Examples Playground */}
            <CodePlayground examples={lesson.codeExamples} />

            {/* Topic 1.1 Interactive 5: Thinking Checklist */}
            {isTopic1_1 && <ThinkingChecklist />}

            {/* Topic 1.2 Interactive 5: Build Your Data Team Challenge */}
            {isTopic1_2 && <BuildYourDataTeam />}

            {/* Topic 1.3 Interactive 6: From Value To Dataset Bridge */}
            {isTopic1_3 && <FromValueToDataset />}

            {/* Topic 1.4 Interactive 8: Trace Table Simulator */}
            {isTopic1_4 && <DryRunSimulator />}

            {/* Topic 1.5 Interactive 8: Function Composition Pipeline */}
            {isTopic1_5 && <FunctionPipelineVisualizer />}

            {/* Topic 1.7 Interactive 8: Consolidated NumPy Playground */}
            {isTopic1_7 && <NumpyPlayground />}

            {/* Topic 1.3 Mini Challenge: Build a Student Profile */}
            {isTopic1_3 && <StudentProfileBuilder />}

            {/* Topic 1.4 Mini Challenge: Analyze the Class */}
            {isTopic1_4 && <AnalyzeTheClassChallenge />}

            {/* Topic 1.5 Mini Challenge: Data Science Toolkit */}
            {isTopic1_5 && <DataScienceToolkitChallenge />}

            {/* Topic 1.6 Mini Challenge: Design Your First Data Science Notebook */}
            {isTopic1_6 && <NotebookDesignChallenge />}

            {/* Topic 1.7 Mini Challenge: Analyze a Class (Module 1 Final Capstone) */}
            {isTopic1_7 && <Module1FinalChallenge />}

            {/* Topic 2.1 Capstone Challenge */}
            {isTopic2_1 && <ApiDetectiveChallenge />}

            {/* Topic 2.2 Capstone Challenge */}
            {isTopic2_2 && <WebDetectiveChallenge />}

            {/* Topic 2.3 Capstone Challenge */}
            {isTopic2_3 && <DatasetDetectiveChallenge />}

            {/* Topic 2.4 Capstone Challenge */}
            {isTopic2_4 && <MissingDataChallenge />}

            {/* Topic 2.5 Capstone Challenge */}
            {isTopic2_5 && <OutlierDetectionChallenge />}

            {/* Topic 2.6 Capstone Challenge */}
            {isTopic2_6 && <DataFormattingChallenge />}

            {/* Topic 2.7 Capstone Challenge */}
            {isTopic2_7 && <DataOperationsChallenge />}

            {/* Topic 3.1 Capstone Challenge */}
            {isTopic3_1 && <DescriptiveStatsFinalChallenge />}

            {/* Topic 3.2 Capstone Challenge & Interpretation Check */}
            {isTopic3_2 && <CampusPlacementChallenge />}
            {isTopic3_2 && <InterpretationCheckLab />}

            {/* Topic 3.3 Capstone Challenge */}
            {isTopic3_3 && <StudentEdaDashboardChallenge />}

            {/* Topic 3.4 Capstone Challenge */}
            {isTopic3_4 && <StudentSuccessChallenge />}

            {/* Topics 3.5-3.11 Capstone Challenges */}
            {isTopic3_5 && <T35Capstone />}
            {isTopic3_6 && <T36Capstone />}
            {isTopic3_7 && <T37Capstone />}
            {isTopic3_8 && <T38Capstone />}
            {isTopic3_9 && <T39Capstone />}
            {isTopic3_10 && <T310Capstone />}
            {isTopic3_11 && <T311Capstone />}
            {/* Module 4 Post-Code Visual Guides & Case Studies */}
            {isTopic4_1 && <ComponentsAnatomyLab />}
            {isTopic4_2 && <AdfDecisionFlowLab />}
            {isTopic4_3 && <SmaVsEmaQuickCompare />}
            {isTopic4_4 && <SmoothingMethodSelector />}
            {isTopic4_5 && <SeasonalAdjustmentDemo />}
            {isTopic4_6 && <ArMaSignatureMatcher />}
            {/* Module 4 Post-Code Animated Teaching Visuals (density fix: 10 blocks/topic) */}
            {isTopic4_1 && <T41Extra6 />}
            {isTopic4_1 && <T41Extra7 />}
            {isTopic4_2 && <T42Extra6 />}
            {isTopic4_2 && <T42Extra7 />}
            {isTopic4_3 && <T43Extra6 />}
            {isTopic4_3 && <T43Extra7 />}
            {isTopic4_4 && <T44Extra6 />}
            {isTopic4_4 && <T44Extra7 />}
            {isTopic4_5 && <T45Extra6 />}
            {isTopic4_5 && <T45Extra7 />}
            {isTopic4_6 && <T46Extra6 />}
            {isTopic4_6 && <T46Extra7 />}
            {/* Module 5 Post-Code Visuals & Capstones */}
            {isTopic5_1 && <T51PostCode />}
            {isTopic5_1 && <T51Capstone />}
            {isTopic5_2 && <T52PostCode />}
            {isTopic5_2 && <T52Capstone />}
            {isTopic5_3 && <T53PostCode />}
            {isTopic5_3 && <T53Capstone />}
            {isTopic5_4 && <LearningCurveSimulator />}
            {isTopic5_4 && <RegularizationShrinkageLab />}
            {isTopic5_5 && <CoefficientInterpreterLab />}
            {isTopic5_5 && <ConfidenceVsPredictionBandLab />}
            {isTopic5_6 && <ModelPersistenceFlowLab />}
            {isTopic5_6 && <ScoringMetricsSwitchLab />}

            <CommonMistakes mistakes={lesson.commonMistakes} />
            <ThinkingApproach strategies={lesson.thinkingStrategies} />
            <InteractiveQuiz questions={lesson.quiz} />

            {/* Topic 3.2 Topic Summary */}
            {isTopic3_2 && <DistributionsTopicSummary />}

            {/* Topic 3.3 Topic Summary */}
            {isTopic3_3 && <VisualizationTopicSummary />}

            {/* Topic 3.4 Topic Summary */}
            {isTopic3_4 && <CorrelationTopicSummary />}

            <TopicSummary lesson={lesson} />
            {/* Module 2 Visual Summaries */}
            {isTopic2_1 && <Topic21Summary />}
            {isTopic2_2 && <Topic22Summary />}
            {isTopic2_3 && <Topic23Summary />}
            {isTopic2_4 && <Topic24Summary />}
            {isTopic2_5 && <Topic25Summary />}
            {isTopic2_6 && <Topic26Summary />}
            {isTopic2_7 && <Topic27Summary />}

            {/* Topics 3.5-3.11 Visual Summaries */}
            {isTopic3_5 && <T35Summary />}
            {isTopic3_6 && <T36Summary />}
            {isTopic3_7 && <T37Summary />}
            {isTopic3_8 && <T38Summary />}
            {isTopic3_9 && <T39Summary />}
            {isTopic3_10 && <T310Summary />}
            {isTopic3_11 && <T311Summary />}
            {/* Module 5 Visual Summaries */}
            {isTopic5_1 && <T51Summary />}
            {isTopic5_2 && <T52Summary />}
            {isTopic5_3 && <T53Summary />}
            {isTopic5_4 && <OverfitDetectiveChecklist />}
            {isTopic5_5 && <ErrorMetricsComparatorLab />}
            {isTopic5_6 && <SklearnEstimatorCheatSheet />}

            {/* Topic 3.1 Transition to 3.2 Distributions */}
            {isTopic3_1 && <TransitionToDistributionsLab />}

            {/* Topic 3.2 Transition to 3.3 Data Visualization */}
            {isTopic3_2 && <TransitionToVisualizationLab />}

            {/* Topic 3.3 Transition to 3.4 Correlation */}
            {isTopic3_3 && <TransitionToCorrelationLab />}

            {/* Topic 3.4 Transition to 3.5 Covariance */}
            {isTopic3_4 && <TransitionToCovarianceLab />}
          </div>

          {/* Sticky Topic Navigation Sidebar */}
          <aside
            style={{
              position: 'sticky',
              top: '5.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            {/* Module Progress Card */}
            <div
              className="ds-glass-panel"
              style={{
                padding: '1.25rem',
                borderRadius: '4px',
                border: '1px solid var(--ds-border-strong)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)', textTransform: 'uppercase' }}>
                  {lesson.moduleId === 'module-5'
                    ? 'Module 5 Progress'
                    : lesson.moduleId === 'module-4'
                    ? 'Module 4 Progress'
                    : lesson.moduleId === 'module-3'
                    ? 'Module 3 Progress'
                    : lesson.moduleId === 'module-2'
                    ? 'Module 2 Progress'
                    : 'Module 1 Progress'}
                </span>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
                  {activeModule?.progress || 0}%
                </span>
              </div>
              <ProgressBar
                value={activeModule?.progress || 0}
                max={100}
                size="small"
                hideLabel
                label={
                  lesson.moduleId === 'module-5'
                    ? 'Module 5'
                    : lesson.moduleId === 'module-4'
                    ? 'Module 4'
                    : lesson.moduleId === 'module-3'
                    ? 'Module 3'
                    : lesson.moduleId === 'module-2'
                    ? 'Module 2'
                    : 'Module 1'
                }
              />
            </div>

            {/* Topics Syllabus Accordion */}
            <div
              className="ds-glass-panel"
              style={{
                borderRadius: '4px',
                border: '1px solid var(--ds-border-strong)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '0.875rem 1rem',
                  borderBottom: '1px solid var(--ds-border-subtle)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--ds-text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Catalog size={16} style={{ color: 'var(--ds-cyan)' }} />
                <span>
                  {lesson.moduleId === 'module-5'
                    ? `Module 5 Topics (${module5LessonList.length})`
                    : lesson.moduleId === 'module-4'
                    ? `Module 4 Topics (${module4LessonList.length})`
                    : lesson.moduleId === 'module-3'
                    ? `Module 3 Topics (${module3LessonList.length})`
                    : lesson.moduleId === 'module-2'
                    ? `Module 2 Topics (${module2LessonList.length})`
                    : `Module 1 Topics (${module1LessonList.length})`}
                </span>
              </div>

              <div style={{ padding: '0.5rem 0' }}>
                {(lesson.moduleId === 'module-5'
                  ? module5LessonList
                  : lesson.moduleId === 'module-4'
                  ? module4LessonList
                  : lesson.moduleId === 'module-3'
                  ? module3LessonList
                  : lesson.moduleId === 'module-2'
                  ? module2LessonList
                  : module1LessonList
                ).map((top, idx) => {
                  const isCurrent = top.slug === lesson.slug;
                  const isDone = isTopicCompleted(top.id);

                  return (
                    <Link
                      key={top.id}
                      href={`/modules/${lesson.moduleId}/${top.slug}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.625rem 1rem',
                        background: isCurrent ? 'var(--ds-cyan-dim)' : 'transparent',
                        borderLeft: isCurrent ? '3px solid var(--ds-cyan)' : '3px solid transparent',
                        textDecoration: 'none',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        <span
                          style={{
                            fontFamily: 'var(--ds-font-mono)',
                            fontSize: '0.75rem',
                            color: isCurrent ? 'var(--ds-cyan)' : 'var(--ds-text-muted)',
                            flexShrink: 0,
                          }}
                        >
                          {top.topicNumber}
                        </span>
                        <span
                          style={{
                            fontSize: '0.8125rem',
                            fontWeight: isCurrent ? 600 : 400,
                            color: isCurrent ? 'var(--ds-text-primary)' : 'var(--ds-text-secondary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {top.title}
                        </span>
                      </div>

                      <div style={{ flexShrink: 0, marginLeft: '6px' }}>
                        {isDone ? (
                          <CheckmarkFilled size={14} style={{ color: 'var(--ds-emerald)' }} />
                        ) : isCurrent ? (
                          <PlayFilledAlt size={12} style={{ color: 'var(--ds-cyan)' }} />
                        ) : null}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
