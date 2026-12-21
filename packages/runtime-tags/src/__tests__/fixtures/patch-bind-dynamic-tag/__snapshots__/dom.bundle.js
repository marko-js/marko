// tags/child.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__count = /*@__PURE__*/ _fill_let_change("b2", 2, ($scope) => _text($scope.a, $scope.c));
const $if_content__input_on = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__count($scope, 0, $scope._.e)));
const $if_content__setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$if_content__count($scope, +$scope.c + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_on._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(0, "<span>Seen <!></span><button>+</button>", "Db%l ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_on($scope, input.on);
};
const $input_on = /*@__PURE__*/ _const(4, $if_content__input_on);
var child_default = /*@__PURE__*/ _template("b", $template, "b%c", 0, $input);

// tags/store.marko
const $last = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(0, ($scope) => _return($scope, {
	last: $scope.a,
	set: $_return($scope)
})));
const $_return = ($scope) => function(next) {
	$last($scope, next);
};
_resumed.c0 = $_return;

// template.marko
const $store = _var_resume("a0", ($scope, store) => {
	_text($scope.c, store?.last);
	$store_set($scope, store?.set);
});
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(3);
const $input_title__OR__input_show__OR__store_set = /*@__PURE__*/ _or_setup("a1", 11, ($scope) => $dynamicTag($scope, $scope.g && child_default, ($_) => ({
	show: $scope.h,
	on: $scope.k
})), 2, 1);
const $store_set = /*@__PURE__*/ _const(10, $input_title__OR__input_show__OR__store_set);
