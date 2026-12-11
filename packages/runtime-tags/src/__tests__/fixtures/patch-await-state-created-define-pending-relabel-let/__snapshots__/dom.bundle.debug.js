// template.marko
const $Body_content__walks = "b%c";
const $Body_content__template = "<!><!><!>";
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $await_content__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_3_q#5/fill", "q/5", ($scope) => _text($scope["#text/1"], $scope.q));
const $await_content__label = /*@__PURE__*/ _closure_get("label/12", ($scope) => $await_content__q($scope, $scope._.label), "__tests__/template.marko_3_label#2:3/subscribe");
const $await_content__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__q($scope, $scope.q + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__label($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button class=inc><!>:<!></button>", " D%c%", $await_content__setup);
const $Body_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $Body_content__p = /*@__PURE__*/ _closure_get("p/11", ($scope) => $Body_content__await_promise($scope, $scope._.p), "__tests__/template.marko_2_p#0:8/subscribe");
const $Body_content__setup = ($scope) => {
	$Body_content__p($scope);
	$await_content($scope);
};
const $Body_content__tag_input_label__closure = /*@__PURE__*/ _closure($await_content__label);
const $Body_content__tag_input_label = /*@__PURE__*/ _const("label", $Body_content__tag_input_label__closure);
const $Body_content__$params = ($scope, $params2) => $Body_content__$temp($scope, $params2[0]);
const $Body_content__$temp = ($scope, $temp) => $Body_content__tag_input_label($scope, $temp.label);
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $Body_content__tag_input_label($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:7/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Body_content__setup($scope["#childScope/0"]);
};
const $p__closure = /*@__PURE__*/ _closure($Body_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Body_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Body_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
