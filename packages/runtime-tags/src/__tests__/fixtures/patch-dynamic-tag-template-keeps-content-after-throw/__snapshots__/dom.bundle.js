// tags/panel.marko
const $catch_content = _content$1("b2", "failed");
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_kept = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g)));
const $if_content__setup = $if_content__input_kept;
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b3", /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.h);
}));

// template.marko
function fail(message) {
	throw new Error(message);
}
const $Kept_content__input_kept = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.a, $scope._.e), 0, "a6", 0);
const $Kept_content = /*@__PURE__*/ _content$1("a2", "<b> </b>", "D ", $Kept_content__input_kept);
_content_closures_resume($Kept_content);
const $Broken_content__input_broken = /*@__PURE__*/ _closure_get_setup("a1", 9, ($scope) => _text($scope.a, fail($scope._.d)), 0, "a5", 0);
const $Broken_content = /*@__PURE__*/ _content$1("a0", "<i> </i>", "D ", $Broken_content__input_broken);
_content_closures_resume($Broken_content);
