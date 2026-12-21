// tags/thrower.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content__setup$1 = ($scope) => _text($scope["#text/0"], boom("body"));
const $if$1 = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup$1);
const $open = /*@__PURE__*/ _fill("__tests__/tags/thrower.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if$1($scope, $scope.open ? 0 : 1)));
const $setup__script$1 = _script("__tests__/tags/thrower.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, true);
	$setup__script$1($scope);
}
var thrower_default = /*@__PURE__*/ _template("__tests__/tags/thrower.marko", $template$2, $walks$2, $setup$2);

// tags/later.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $count__script = _script("__tests__/tags/later.marko/effect/count#0", ($scope) => console.log(`effect ${$scope.count}`));
const $count = /*@__PURE__*/ _fill("__tests__/tags/later.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/2", ($scope) => {
	_text($scope["#text/1"], seen(String($scope.count)));
	$count__script($scope);
}));
const $setup__script = _script("__tests__/tags/later.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup$1($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
var later_default = /*@__PURE__*/ _template("__tests__/tags/later.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$2, $template$1), /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$2, $walks$1), $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
