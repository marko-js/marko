// tags/keep.marko
const $for_content6__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content6__$params = ($scope, item) => $for_content6__dynamicTag($scope, item);
const $for_content5__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content5__$params = ($scope, $_, body) => $for_content5__dynamicTag($scope, body);
const $for_content4__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content4__$params = ($scope, $_, body) => $for_content4__dynamicTag($scope, body);
const $for_content3__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content3__$params = ($scope, body) => $for_content3__dynamicTag($scope, body);
const $for_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content2__dynamicTag2 = /*@__PURE__*/ _dynamic_tag(1);
const $for_content2__$params = ($scope, $temp) => {
	$for_content2__dynamicTag($scope, $temp[0]);
	$for_content2__dynamicTag2($scope, $temp[1]);
};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, body) => $for_content__dynamicTag($scope, body);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__input_list = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for($scope, [$scope._.e])));
const $if_content__setup = ($scope) => {
	$if_content__input_list._($scope);
	$if_content__input_map._($scope);
	$if_content__input_set._($scope);
	$if_content__input_bare._($scope);
	$if_content__input_got._($scope);
	$if_content__input_item._($scope);
};
const $if_content__for2 = /*@__PURE__*/ _for_of_unkeyed(1, "<!><!><!><!>", "b%b%", 0, $for_content2__$params);
const $if_content__input_map = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for2($scope, [$scope._.f])));
const $if_content__for3 = /*@__PURE__*/ _for_of_unkeyed(2, "<!><!><!>", "b%", 0, $for_content3__$params);
const $if_content__input_set = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for3($scope, [$scope._.g])));
const $if_content__for4 = /*@__PURE__*/ _for_in(3, "<!><!><!>", "b%", 0, $for_content4__$params);
const $if_content__input_bare = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for4($scope, [$scope._.h])));
const $if_content__for5 = /*@__PURE__*/ _for_in(4, "<!><!><!>", "b%", 0, $for_content5__$params);
const $if_content__input_got = /*@__PURE__*/ _register("b6", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for5($scope, [$scope._.i])));
const $if_content__for6 = /*@__PURE__*/ _for_of_unkeyed(5, "<!><!><!>", "b%", 0, $for_content6__$params);
const $if_content__input_item = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for6($scope, [$scope._.j])));
const $if = /*@__PURE__*/ _if(1, "<!><!><!><!><!><!><!><!>", "b%b%b%b%b%b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(10, ($scope) => $if($scope, $scope.k ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.k);
}));

// tags/wrap.marko
const $item_content2__input_second = /*@__PURE__*/ _closure_get_setup("c15", 26, ($scope) => _text($scope.a, $scope._.l), 0, "c24", 0);
const $item_content2 = /*@__PURE__*/ _content$1("c14", "<b> </b>", "D ", $item_content2__input_second);
_content_closures_resume($item_content2);
const $item_content__input_first = /*@__PURE__*/ _closure_get_setup("c13", 25, ($scope) => _text($scope.a, $scope._.k), 0, "c23", 0);
const $item_content = /*@__PURE__*/ _content$1("c12", "<b> </b>", "D ", $item_content__input_first);
_content_closures_resume($item_content);
const $Got_content__input_got = /*@__PURE__*/ _closure_get_setup("c11", 24, ($scope) => _text($scope.a, $scope._.i), 0, "c22", 0);
const $Got_content = /*@__PURE__*/ _content$1("c10", "<b> </b>", "D ", $Got_content__input_got);
_content_closures_resume($Got_content);
const $Bare_content__input_bare = /*@__PURE__*/ _closure_get_setup("c9", 23, ($scope) => _text($scope.a, $scope._.h), 0, "c21", 0);
const $Bare_content = /*@__PURE__*/ _content$1("c8", "<b> </b>", "D ", $Bare_content__input_bare);
_content_closures_resume($Bare_content);
const $Unique_content__input_unique = /*@__PURE__*/ _closure_get_setup("c7", 22, ($scope) => _text($scope.a, $scope._.g), 0, "c20", 0);
const $Unique_content = /*@__PURE__*/ _content$1("c6", "<b> </b>", "D ", $Unique_content__input_unique);
_content_closures_resume($Unique_content);
const $Key_content__input_key = /*@__PURE__*/ _closure_get_setup("c5", 21, ($scope) => _text($scope.a, $scope._.f), 0, "c19", 0);
const $Key_content = /*@__PURE__*/ _content$1("c4", "<b> </b>", "D ", $Key_content__input_key);
_content_closures_resume($Key_content);
const $Mapped_content__input_mapped = /*@__PURE__*/ _closure_get_setup("c3", 20, ($scope) => _text($scope.a, $scope._.e), 0, "c18", 0);
const $Mapped_content = /*@__PURE__*/ _content$1("c2", "<b> </b>", "D ", $Mapped_content__input_mapped);
_content_closures_resume($Mapped_content);
const $Listed_content__input_listed = /*@__PURE__*/ _closure_get_setup("c1", 19, ($scope) => _text($scope.a, $scope._.d), 0, "c17", 0);
const $Listed_content = /*@__PURE__*/ _content$1("c0", "<b> </b>", "D ", $Listed_content__input_listed);
_content_closures_resume($Listed_content);
