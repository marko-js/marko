// tags/thrower.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope["#text/0"], boom("child"));
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/thrower.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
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
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#0", "input_show/4", ($scope) => $try_content__dynamicTag($scope, $scope._.input_show && thrower_default));
const $try_content__setup = $try_content__input_show;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_show($scope, input.show);
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
