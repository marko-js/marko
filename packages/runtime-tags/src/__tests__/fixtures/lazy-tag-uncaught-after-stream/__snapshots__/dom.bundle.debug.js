// fail.marko
const $template = "<span>child</span>";
const $walks = "b";
const $setup = ($_) => {};
throw new Error("load failed");
var fail_default = /*@__PURE__*/ _template("__tests__/fail.marko", $template, "b", $setup);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
let $load_Fail_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:fail.marko.setup.mjs"));
const $await_content__count = /*@__PURE__*/ _let("count/5", ($scope) => _text($scope["#text/2"], $scope.count));
const $await_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__count($scope, +$scope.count + 1);
}));
const $await_content__setup = ($scope) => {
	$await_content__count($scope, 0);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, value) => _text($scope["#text/1"], value);
const $if_content__setup = ($scope) => $load_Fail_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get("show/2", ($scope) => $try_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko/subscribe/show#1");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<button><!> <!></button>", " D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $try_content__setup = ($scope) => {
	$try_content__show($scope);
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("ok", 2));
};
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let("show/1", $show__closure);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => requestAnimationFrame(() => {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

// v:fail.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
