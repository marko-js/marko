// template.marko
const $load_Lazy_trigger = /*@__PURE__*/ _load_trigger("_a", /*@__PURE__*/ _load_event_trigger("click", "body"));
let $load_Lazy_tag_input_text = /*@__PURE__*/ _load_signal(($_) => import("./v:lazy.marko.input_text.mjs"), "_a", $load_Lazy_trigger);
const $placeholder_content = _content$1("b3", "waiting");
const $await_content__text = /*@__PURE__*/ _closure_get_setup("b2", 7, ($scope) => $load_Lazy_tag_input_text($scope.b, $scope._._.f), ($scope) => $scope._._);
const $text = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__text)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$text($scope, "xa");
}));

// lazy.marko
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("a2", 7, ($scope) => _html($scope, $scope.g($scope.f), "a"));
const $input_text = /*@__PURE__*/ _const(5, $input_text__OR__highlight);
const $highlight = _bind_global(/*@__PURE__*/ _global_path(_filled_id("a0 d")), ($scope) => function(text) {
	return text.replace($scope.d, (m) => `<b class=${$scope.$.user.theme}>${m}</b>`);
}, "user", "theme", 0);
