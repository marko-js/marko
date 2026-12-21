// tags/panel.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__content = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $Fold_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__content);
const $Fold_content__open = /*@__PURE__*/ _fill("b6", /*@__PURE__*/ _let(5, ($scope) => $Fold_content__if($scope, $scope.f ? 0 : 1)));
const $Fold_content__setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$Fold_content__open($scope, !$scope.f);
}));
const $Fold_content__setup = ($scope) => {
	$Fold_content__open($scope, false);
	$Fold_content__setup__script($scope);
};
const $Fold_content__$params = ($scope, $params2) => $Fold_content__content($scope, $params2[0].content);
const $Fold_content__content = /*@__PURE__*/ _const(4, $if_content__content);
const $Fold_content = _content$1("b2", "<button>toggle</button><!><!>", " b%", $Fold_content__setup, $Fold_content__$params);
const $inputonFolddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("b1", 7, ($scope) => _text($scope.a, $scope._.e), 0, "b5", 0);
const $inputonFolddiv_content = /*@__PURE__*/ _content$1("b0", "<b> </b>", "D ", $inputonFolddiv_content__input_note);
_content_closures_resume($inputonFolddiv_content);
