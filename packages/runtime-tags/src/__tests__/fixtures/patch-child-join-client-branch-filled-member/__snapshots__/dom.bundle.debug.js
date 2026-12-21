// tags/child.marko
const $template$1 = "<!><!><!><button class=t>t</button>";
const $walks$1 = "b%b%b b";
const $if_content2__input_a__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_a#1 ^input_a"), ($scope) => _debug_el_read($scope["#div/0"]).textContent = "s:" + $scope._.input_a);
const $if_content2__input_a = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_a#7", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content2__input_a__script));
const $if_content2__setup = $if_content2__input_a;
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_a+input_b#6", 1, ($scope) => _text($scope["#text/0"], $scope._.input_a + $scope._.input_b));
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_a#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_a__OR__input_b));
const $if_content__setup = ($scope) => {
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
};
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#5", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_a__OR__input_b));
const $if2 = /*@__PURE__*/ _if("#text/1", "<div></div>", " ", $if_content2__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/8", ($scope) => $if2($scope, $scope.open ? 0 : 1)));
const $setup__script$1 = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script$1($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_a$1($scope, input.a);
	$input_b$1($scope, input.b);
};
const $input_a$1 = /*@__PURE__*/ _const("input_a", ($scope) => {
	$if_content__input_a($scope);
	$if_content2__input_a($scope);
});
const $input_b$1 = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/8", ($scope) => $input_b$1($scope["#childScope/0"], $scope.n)));
const $s = _fill_resume("__tests__/template.marko/fill/s#2", /*@__PURE__*/ _fill_let("s/9", ($scope) => $input_show$1($scope["#childScope/0"], $scope.s)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$n($scope, $scope.n + "k");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
	$n($scope, "k");
	$s($scope, true);
	$setup__script($scope);
}
const $input_a = ($scope, input_a) => {
	$input_a$1($scope["#childScope/0"], input_a);
	$input_a$1($scope["#childScope/1"], input_a);
};
const $input_b = ($scope, input_b) => $input_b$1($scope["#childScope/1"], input_b);
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/1"], input_show);
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
