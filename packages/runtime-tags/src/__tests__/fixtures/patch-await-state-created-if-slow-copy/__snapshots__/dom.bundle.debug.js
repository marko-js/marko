// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $await_content__n = /*@__PURE__*/ _fill_let("__tests__/template.marko_2_n#5/fill", "n/5", ($scope) => _text($scope["#text/1"], $scope.n));
const $await_content__input_start = /*@__PURE__*/ _closure_get("input_start/8", ($scope) => $await_content__n($scope, $scope._._.input_start), "__tests__/template.marko_2_input_start#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_start#6/subscribers", 0);
const $await_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__n($scope, +$scope.n + 1);
}));
const $await_content__setup = ($scope) => {
	$await_content__input_start($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button class=inc><!>:<!></button>", " D%c%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:7/setup");
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$await_content($scope);
};
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $if_content__p);
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start__closure = /*@__PURE__*/ _closure($await_content__input_start);
const $input_start = /*@__PURE__*/ _const("input_start", $input_start__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
