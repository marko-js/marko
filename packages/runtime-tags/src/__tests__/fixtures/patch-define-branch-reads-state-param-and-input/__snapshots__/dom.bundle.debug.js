// template.marko
const $D_content__walks = "b%b%c";
const $D_content__template = "<!><!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button> </button>`)($D_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& D l`)($D_content__walks);
const $for_content__input_n__OR__p_t = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.p_t + $scope._._.input_n + $scope["#LoopKey"]), "__tests__/template.marko_3_input_n#0:6_p_t#1:4/setup");
const $for_content__input_n = /*@__PURE__*/ _closure_get("input_n/10", $for_content__input_n__OR__p_t, "__tests__/template.marko_3_input_n#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_n#6/subscribers", 1);
const $for_content__setup = ($scope) => {
	$for_content__input_n($scope);
	$for_content__p_t._($scope);
};
const $for_content__p_t = /*@__PURE__*/ _for_closure("#text/1", $for_content__input_n__OR__p_t, "__tests__/template.marko_3_p_t#1:4/setup", 12);
const $if_content__input_n__OR__p_t = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.p_t + $scope._._.input_n), "__tests__/template.marko_2_input_n#0:6_p_t#1:4/setup");
const $if_content__input_n = /*@__PURE__*/ _closure_get("input_n/10", $if_content__input_n__OR__p_t, "__tests__/template.marko_2_input_n#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_n#6/subscribers", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_n($scope);
	$if_content__p_t._($scope);
};
const $if_content__p_t = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_n__OR__p_t, "__tests__/template.marko_2_p_t#1:4/setup");
const $D_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup);
const $D_content__input_show = /*@__PURE__*/ _closure_get("input_show/9", ($scope) => $D_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:5/subscribe");
const $D_content__setup = ($scope) => {
	$D_content__input_show($scope);
	$D_content__input_items($scope);
};
const $D_content__for = /*@__PURE__*/ _for_of("#text/1", "<em> </em>", "D ", $for_content__setup);
const $D_content__input_items = /*@__PURE__*/ _closure_get("input_items/11", ($scope) => $D_content__for($scope, [$scope._.input_items, "id"]), "__tests__/template.marko_1_input_items#0:7/subscribe");
const $D_content__tag_input_t = /*@__PURE__*/ _const("p_t", ($scope) => {
	$if_content__p_t($scope);
	$for_content__p_t($scope);
});
const $D_content__$params = ($scope, $params2) => $D_content__p($scope, $params2[0]);
const $D_content__p = ($scope, p) => $D_content__tag_input_t($scope, p.t);
const $s = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_s#8/fill", "s/8", ($scope) => {
	$D_content__tag_input_t($scope["#childScope/0"], $scope.s);
	_text($scope["#text/2"], $scope.s);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$s($scope, +$scope.s + 1);
}));
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$D_content__setup($scope["#childScope/0"]);
	$s($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_n($scope, input.n);
	$input_items($scope, input.items);
};
const $input_show__closure = /*@__PURE__*/ _closure($D_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_n__closure = /*@__PURE__*/ _closure($if_content__input_n, $for_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
const $input_items__closure = /*@__PURE__*/ _closure($D_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
