// template.marko
const $for_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content2__$params = ($scope, it) => $for_content2__dynamicTag($scope, it);
const $Plain_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", 0, $for_content2__$params);
const $Plain_content__$params = ($scope, $params4) => $Plain_content__for($scope, [$params4[0].item]);
const $Plain_content = _content$1("a6", "<!><!><!>", "b%", 0, $Plain_content__$params);
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, it) => $for_content__dynamicTag($scope, it);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__item = /*@__PURE__*/ _register("a11", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for($scope, [$scope._.e])));
const $Wrap_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__item);
const $Wrap_content__open = /*@__PURE__*/ _fill("a10", /*@__PURE__*/ _let(5, ($scope) => $Wrap_content__if($scope, $scope.f ? 0 : 1)));
const $Wrap_content__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$Wrap_content__open($scope, !$scope.f);
}));
const $Wrap_content__setup = ($scope) => {
	$Wrap_content__open($scope, true);
	$Wrap_content__setup__script($scope);
};
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__item($scope, $params2[0].item);
const $Wrap_content__item = /*@__PURE__*/ _const(4, $if_content__item);
const $Wrap_content = _content$1("a4", "<button class=toggle>t</button><!><!>", " b%", $Wrap_content__setup, $Wrap_content__$params);
const $item_content2__input_b = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.a, $scope._.f), 0, "a9", 0);
const $item_content2 = /*@__PURE__*/ _content$1("a2", "<b> </b>", "D ", $item_content2__input_b);
_content_closures_resume($item_content2);
const $item_content__input_a = /*@__PURE__*/ _closure_get_setup("a1", 9, ($scope) => _text($scope.a, $scope._.e), 0, "a8", 0);
const $item_content = /*@__PURE__*/ _content$1("a0", "<em> </em>", "D ", $item_content__input_a);
_content_closures_resume($item_content);
