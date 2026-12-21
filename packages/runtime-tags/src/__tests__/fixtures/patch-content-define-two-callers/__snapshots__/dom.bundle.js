// template.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__body = /*@__PURE__*/ _register("a9", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $Panel_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__body);
const $Panel_content__open = ($scope, open) => $Panel_content__if($scope, open ? 0 : 1);
const $body_content2__input_title = /*@__PURE__*/ _closure_get_setup("a4", 8, ($scope) => _text($scope.a, $scope._.f), 0, "a7", 1);
const $body_content2 = _content$1("a3", "<strong> </strong>", "D ", $body_content2__input_title);
const $body_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.a, $scope._.f), 0, "a7", 0);
const $body_content = _content$1("a1", "<em> </em>", "D ", $body_content__input_title);
const $count = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => $Panel_content__open($scope.a, $scope.h % 2 === 0)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.h + 1);
}));
