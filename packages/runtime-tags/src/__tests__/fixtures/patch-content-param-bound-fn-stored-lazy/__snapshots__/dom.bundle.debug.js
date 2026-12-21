// lazy.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/lazy.marko/setup/input_content+input_title#1", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fn: $fn($scope) })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title);
const $input = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title($scope, input.title);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/lazy.marko/fn/$fn#0 input_title")] = $fn;
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", $template, "b%c", 0, $input);

// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%/&c";
let $load_Lazy_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:lazy.marko.setup.mjs"));
let $load_Lazy_tag_input_content = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_content.mjs"), "ready:__tests__/lazy.marko");
let $load_Lazy_tag_input_title = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_title.mjs"), "ready:__tests__/lazy.marko");
const $Lazy_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#1 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Lazy_content__fn = /*@__PURE__*/ _const("fn", $Lazy_content__fn__script);
const $Lazy_content__$params = ($scope, $params2) => $Lazy_content__fn($scope, $params2[0].fn);
const $Lazy_content = _content_resume("__tests__/template.marko/content#0", "<button class=call>call</button><pre></pre>", " b ", 0, $Lazy_content__$params);
function $setup($scope) {
	$load_Lazy_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Lazy_tag_input_content($scope["#childScope/1"], $Lazy_content($scope));
}
const $input_title = ($scope, input_title) => $load_Lazy_tag_input_title($scope["#childScope/1"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:lazy.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];
