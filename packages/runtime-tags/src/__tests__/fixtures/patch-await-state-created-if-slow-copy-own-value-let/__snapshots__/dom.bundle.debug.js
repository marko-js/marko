// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $await_content__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_2_q#5/fill", "q/5", ($scope) => _text($scope["#text/1"], $scope.q));
const $await_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__q($scope, $scope.q + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__q($scope, "k");
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button class=q><!>:<!></button>", " D%c%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$await_content($scope);
};
const $p = _fill_let_resume("__tests__/template.marko_0_p#5/fill", "p/5", $if_content__p);
const $input_promise = $p;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
