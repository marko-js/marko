// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.j));
const $if_content__setup = $if_content__item;
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $input_visible__OR__item = /*@__PURE__*/ _or_setup("e2", 10, ($scope) => $if($scope, $scope.j !== true && $scope.i ? 0 : 1), 1, 1);
const $item = _var_resume("e0", /*@__PURE__*/ _fill("e0", /*@__PURE__*/ _const(9, ($scope) => {
	$input_visible__OR__item($scope);
	$if_content__item($scope);
})));

// tags/host.marko
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("d1", 6, ($scope) => _text($scope.a, $scope._.d), 0, "d2", 0);
const $Item_content = /*@__PURE__*/ _content$1("d0", "<button> </button>", "D ", $Item_content__input_label);
_content_closures_resume($Item_content);
