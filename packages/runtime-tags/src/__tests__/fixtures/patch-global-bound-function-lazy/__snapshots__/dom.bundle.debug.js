// lazy.marko
const $template = "<div> </div>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("__tests__/lazy.marko/setup/input_text+highlight#2", 7, ($scope) => _html($scope, $scope.highlight($scope.input_text), "#text/0"));
const $highlight2 = /*@__PURE__*/ _const("highlight", $input_text__OR__highlight);
const $input_match__$global_user = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/lazy.marko/global/$global_user#1"), /*@__PURE__*/ _global_or(4, ($scope) => $highlight2($scope, $highlight($scope))), "user", "theme", 0);
const $input_match = /*@__PURE__*/ _const("input_match", $input_match__$global_user);
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__highlight);
const $input = ($scope, input) => {
	$input_match($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = _bind_global(/*@__PURE__*/ _global_path(_filled_id("__tests__/lazy.marko/fn/$highlight#0 input_match")), ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "user").theme}>${m}</b>`);
}, "user", "theme", 0);
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", $template, "D l", 0, $input);

// template.marko
const $template = "<button>edit</button><!><!>";
const $walks = " b%c";
const $load_Lazy_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/lazy.marko", /*@__PURE__*/ _load_event_trigger("click", "body"));
let $load_Lazy_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Lazy_trigger(($_) => import("./v:lazy.marko.setup.mjs")));
let $load_Lazy_tag_input_text = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_text.mjs"), "ready:__tests__/lazy.marko", $load_Lazy_trigger);
let $load_Lazy_tag_input_match = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_match.mjs"), "ready:__tests__/lazy.marko", $load_Lazy_trigger);
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "waiting");
const $await_content__text = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/text#2", "text/7", ($scope) => $load_Lazy_tag_input_text($scope["#childScope/1"], $scope._._.text), ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__text($scope);
	$load_Lazy_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Lazy_tag_input_match($scope["#childScope/1"], /x/g);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%/&", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_pending#1", "input_pending/6", ($scope) => $try_content__await_promise($scope, $scope._.input_pending));
const $try_content__setup = ($scope) => {
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $text__closure = /*@__PURE__*/ _closure($await_content__text);
const $text = /*@__PURE__*/ _fill("__tests__/template.marko/fill/text#4", /*@__PURE__*/ _fill_let("text/5", $text__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$text($scope, "axbx");
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_pending($scope, input.pending);
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:lazy.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
