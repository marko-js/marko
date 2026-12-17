// child.marko
const $template = "<span>child</span>";
const $walks = "b";
const $setup = ($_) => {};
throw new Error("load failed");
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "b", $setup);

// template.marko
const $template = "<button>show</button><!><!><!>";
const $walks = " b%b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $await_content2__$params = ($scope, value) => _text($scope["#text/0"], value);
const $if_content2__setup = ($scope) => $load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $catch_content2__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content2 = _content_resume("__tests__/template.marko_9*content", "<i> </i>", "D ", 0, $catch_content2__$params);
const $placeholder_content2 = _content_resume("__tests__/template.marko_8*content", "loading local");
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_5*content", "<em> </em>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko_4*content", "loading outer");
const $try_content3__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content2__setup);
const $try_content3__show = /*@__PURE__*/ _closure_get("show/4", ($scope) => $try_content3__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko_3_show#0:3/subscribe");
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", " ", " ");
const $try_content3__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content3__setup = ($scope) => {
	$try_content3__show($scope);
	$await_content2($scope);
	$try_content3__await_promise($scope, resolveAfter("discarded", 4));
};
const $try_content2__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $try_content2__show = /*@__PURE__*/ _closure_get("show/4", ($scope) => $try_content2__if($scope, $scope._._.show ? 0 : 1), ($scope) => $scope._._, "__tests__/template.marko_2_show#0:3/subscribe");
const $try_content2__setup = $try_content2__show;
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__try($scope);
	$try_content__await_promise($scope, resolveAfter("done", 4));
};
const $show__closure = /*@__PURE__*/ _closure($try_content2__show, $try_content3__show);
const $show = /*@__PURE__*/ _let("show/3", $show__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
const $try2 = /*@__PURE__*/ _try("#text/2", "<!><!><!><!>", "b%b%", $try_content3__setup, $placeholder_content2, $catch_content2);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$try($scope);
	$try2($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
