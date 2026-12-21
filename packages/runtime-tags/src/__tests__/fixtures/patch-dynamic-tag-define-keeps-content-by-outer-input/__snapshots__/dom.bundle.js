// tags/holder.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__content = /*@__PURE__*/ _register("b8", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d)));
const $if_content__setup = $if_content__content;
const $inputflatpFold_content__input_note = /*@__PURE__*/ _closure_get_setup("b3", 9, ($scope) => _text($scope.a, $scope._.f), 0, "b6", 0);
const $inputflatpFold_content = /*@__PURE__*/ _content$1("b2", "<b> </b>", "D ", $inputflatpFold_content__input_note);
_content_closures_resume($inputflatpFold_content);
const $Fold_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $Fold_content__input_open = /*@__PURE__*/ _closure_get_setup("b1", 8, ($scope) => $Fold_content__if($scope, $scope._.d ? 0 : 1), 0, "b5", 0);
const $Fold_content__setup = $Fold_content__input_open;
const $Fold_content__$params = ($scope, $params2) => $Fold_content__content($scope, $params2[0].content);
const $Fold_content__content = /*@__PURE__*/ _const(3, $if_content__content);
const $Fold_content = _content$1("b0", "<!><!><!>", "b%", $Fold_content__setup, $Fold_content__$params);
const $input_open__closure = /*@__PURE__*/ _closure($Fold_content__input_open);
const $input_open = /*@__PURE__*/ _const(3, $input_open__closure);

// template.marko
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_open($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
