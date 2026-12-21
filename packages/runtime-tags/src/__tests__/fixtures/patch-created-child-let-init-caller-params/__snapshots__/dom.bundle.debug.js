// tags/seed.marko
const $template$2 = "<button> </button><button> </button>";
const $walks$2 = " D l D l";
const $t$1 = _let("t/9", ($scope) => _text($scope["#text/3"], $scope.t));
const $input_p__OR__s = /*@__PURE__*/ _or_setup("__tests__/tags/seed.marko/setup/input_p+s#2", 8, ($scope) => $t$1($scope, $scope.input_p + $scope.s));
const $s$1 = /*@__PURE__*/ _fill("__tests__/tags/seed.marko/fill/s#1", /*@__PURE__*/ _fill_let("s/7", ($scope) => {
	_text($scope["#text/1"], $scope.s);
	$input_p__OR__s($scope);
}));
const $setup__script$2 = _script("__tests__/tags/seed.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$s$1($scope, +$scope.s + 1);
	});
	_on($scope["#button/2"], "click", function() {
		$s$1($scope, $scope.s + $scope.input_p);
	});
});
function $setup$2($scope) {
	$s$1($scope, 0);
	$setup__script$2($scope);
}
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__OR__s);
const $input$2 = ($scope, input) => $input_p($scope, input.p);
var seed_default = /*@__PURE__*/ _template("__tests__/tags/seed.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/pair.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $t = _let("t/8", ($scope) => _text($scope["#text/1"], $scope.t));
const $input_a__OR__input_b__OR__s = /*@__PURE__*/ _or_setup("__tests__/tags/pair.marko/setup/input_a+input_b+s#2", 7, ($scope) => $t($scope, $scope.input_a + $scope.input_b + $scope.s), 2);
const $s = /*@__PURE__*/ _fill("__tests__/tags/pair.marko/fill/s#1", /*@__PURE__*/ _fill_let("s/6", $input_a__OR__input_b__OR__s));
const $setup__script$1 = _script("__tests__/tags/pair.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$s($scope, +$scope.s + 1);
	$t($scope, $scope.t + 10);
}));
function $setup$1($scope) {
	$s($scope, 0);
	$setup__script$1($scope);
}
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__OR__input_b__OR__s);
const $input_b = /*@__PURE__*/ _const("input_b", $input_a__OR__input_b__OR__s);
const $input$1 = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
var pair_default = /*@__PURE__*/ _template("__tests__/tags/pair.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><button class=m>m</button>";
const $walks = "b%b b";
const $for_content__input_x__OR__m = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_x+m#5", 5, ($scope) => $input_p($scope["#childScope/2"], $scope._.m + $scope._.input_x));
const $for_content__input_x = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_x#3", /*@__PURE__*/ _for_closure("#text/0", ($scope) => {
	$input_p($scope["#childScope/3"], $scope._.input_x);
	$input_b($scope["#childScope/4"], $scope._.input_x);
	$for_content__input_x__OR__m($scope);
}, 7));
const $for_content__setup = ($scope) => {
	$for_content__input_x._($scope);
	$for_content__m._($scope);
	$setup$2($scope["#childScope/0"]);
	$setup$2($scope["#childScope/1"]);
	$input_p($scope["#childScope/1"], 1);
	$setup$2($scope["#childScope/2"]);
	$setup$2($scope["#childScope/3"]);
	$setup$1($scope["#childScope/4"]);
};
const $for_content__m = /*@__PURE__*/ _register("__tests__/template.marko/setup/m#4", /*@__PURE__*/ _for_closure("#text/0", ($scope) => {
	$input_p($scope["#childScope/0"], $scope._.m);
	$input_a($scope["#childScope/4"], $scope._.m);
	$for_content__input_x__OR__m($scope);
}, 8));
const $m = /*@__PURE__*/ _fill("__tests__/template.marko/fill/m#1", /*@__PURE__*/ _fill_let("m/6", $for_content__m));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$m($scope, +$scope.m + 1);
}));
function $setup($scope) {
	$m($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `${_w0}${_w1}${_w2}${_w3}${_w4}`)($template$2, $template$2, $template$2, $template$2, $template$1), /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `/${_w0}&/${_w1}&/${_w2}&/${_w3}&/${_w4}&`)($walks$2, $walks$2, $walks$2, $walks$2, $walks$1), $for_content__setup);
const $input_more = ($scope, input_more) => $for($scope, [input_more, "id"]);
const $input = ($scope, input) => {
	$input_more($scope, input.more);
	$input_x($scope, input.x);
};
const $input_x = /*@__PURE__*/ _const("input_x", $for_content__input_x);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
