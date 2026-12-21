// child.marko
const $template = "<em>child</em>";
const $walks = "b";
const $setup = ($_) => {};
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "b");

// template.marko
const $template = "<button>open</button><!><!>";
const $walks = " b%c";
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $catch_content = _content_resume("__tests__/template.marko/content#4", "<b>caught</b>");
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "<i>loading</i>");
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#1", "input_fail/6", ($scope) => _text($scope["#text/0"], check($scope._.input_fail)));
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__open($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#2", "open/7", ($scope) => $try_content__if($scope, $scope._.open ? 0 : 1));
const $open__closure = /*@__PURE__*/ _closure($try_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#5", /*@__PURE__*/ _fill_let("open/5", $open__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<p> </p><!><!>", "D l%", $try_content__setup, $placeholder_content, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, true);
}));
function $setup($scope) {
	$open($scope, false);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_fail($scope, input.fail);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
