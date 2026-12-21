// tags/card.marko
const $template = "<section><!></section>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag;

// template.marko
const $catch_content = _content$1("a4", "error");
const $try_content__field = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => $input_content($scope.a, $scope._.c));
const $for_content__setup = /* @__PURE__ */ _try(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $try_content__field, 0, $catch_content);
const $for_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__field));
const $Field_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.c, $scope._.e), 0, "a6", 0);
const $Field_content__uid = ($scope, uid) => {
	_attr($scope.a, "id", uid);
	_attr($scope.b, "for", uid);
};
const $Field_content__setup = ($scope) => {
	$Field_content__input_label($scope);
	$Field_content__uid($scope, _id($scope));
};
const $Field_content = _content$1("a1", "<input><label> </label>", " b D ", $Field_content__setup);
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $rows = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(6, ($scope) => $for($scope, [$scope.g])));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$rows($scope, []);
}));
