// tags/thrower.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content__setup$1 = ($scope) => _text($scope["#text/0"], boom("body"));
const $if$1 = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup$1);
const $open = /*@__PURE__*/ _fill("__tests__/tags/thrower.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if$1($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/thrower.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var thrower_default = /*@__PURE__*/ _template("__tests__/tags/thrower.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
function log(message) {
	console.log(`render ${message}`);
	return message;
}
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__outerOn = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/outerOn#1", "outerOn/3", ($scope) => _text($scope["#text/1"], log(`in body ${$scope._.outerOn}`)));
const $try_content__setup = ($scope) => {
	$try_content__outerOn($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__outerOn__closure = /*@__PURE__*/ _closure($try_content__outerOn);
const $if_content__outerOn = /*@__PURE__*/ _fill("__tests__/template.marko/fill/outerOn#4", /*@__PURE__*/ _fill_let("outerOn/2", $if_content__outerOn__closure));
const $if_content__try = /*@__PURE__*/ _try("#text/1", /*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)($walks$1), $try_content__setup, 0, $catch_content);
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__outerOn($scope, !$scope.outerOn);
}));
const $if_content__setup = ($scope) => {
	$if_content__outerOn($scope, true);
	$if_content__try($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button>outer</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
