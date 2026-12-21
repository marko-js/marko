// template.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__content = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g)));
const $Fold_content__if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__content);
const $Fold_content__open = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => $Fold_content__if($scope, $scope.h ? 0 : 1)));
const $Fold_content__setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$Fold_content__open($scope, !$scope.h);
}));
const $Fold_content__setup = ($scope) => {
	$Fold_content__open($scope, false);
	$Fold_content__setup__script($scope);
};
const $Fold_content__$params = ($scope, $params2) => {
	_text($scope.b, $params2[0]);
	$Fold_content__content($scope, $params2[1].content);
};
const $Fold_content__content = /*@__PURE__*/ _const(6, $if_content__content);
const $Fold_content = _content$1("a2", "<button> </button><!><!>", " D l%", $Fold_content__setup, $Fold_content__$params);
const $inputflatpFold_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.a, $scope._.e), 0, "a5", 0);
const $inputflatpFold_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $inputflatpFold_content__input_note);
_content_closures_resume($inputflatpFold_content);
