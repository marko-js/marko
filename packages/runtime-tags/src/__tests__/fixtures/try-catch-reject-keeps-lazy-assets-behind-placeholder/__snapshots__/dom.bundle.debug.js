// child.marko
const $template = "<span> </span>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_value__script = _script("__tests__/child.marko/effect/input_value#0", ($scope) => console.log("loaded " + $scope.input_value));
const $input_value = /*@__PURE__*/ _const("input_value", ($scope) => {
	_text($scope["#text/0"], $scope.input_value);
	$input_value__script($scope);
});
const $input = ($scope, input) => $input_value($scope, input.value);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "D l", 0, $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/2", " ", " ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $try_content2__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_value($scope["#childScope/1"], "body");
	$await_content($scope);
	$try_content2__await_promise($scope, resolveAfter("never shown", 2));
};
const $catch_content__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_value($scope["#childScope/1"], "catch");
};
const $catch_content__$params = ($scope, err) => _text($scope["#text/2"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<!><!> caught <!>", "b%/&c%", $catch_content__setup, $catch_content__$params);
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%/&b%", $try_content2__setup, $placeholder_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", " ", " ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__setup = ($scope) => {
	$await_content2($scope);
	$try_content__try($scope);
	$try_content__await_promise($scope, rejectAfter(new Error("ERROR!"), 0));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
