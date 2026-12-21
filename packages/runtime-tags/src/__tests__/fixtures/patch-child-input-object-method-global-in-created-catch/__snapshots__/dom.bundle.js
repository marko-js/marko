// tags/code-block.marko
const $template = "<!><!><!>";
const $else_content__input_text__OR__highlight = /*@__PURE__*/ _or_setup("b9", 1, ($scope) => _html($scope, $scope._.h($scope._.f), "a"));
const $else_content__input_text = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _if_closure(0, 1, $else_content__input_text__OR__highlight));
const $else_content__setup = ($scope) => {
	$else_content__input_text._($scope);
	$else_content__highlight._($scope);
};
const $else_content__highlight = /*@__PURE__*/ _register("b8", /*@__PURE__*/ _if_closure(0, 1, $else_content__input_text__OR__highlight));
const $if_content__input_text__OR__highlight = /*@__PURE__*/ _or_setup("b5", 1, ($scope) => _html($scope, $scope._.h($scope._.f), "a"));
const $if_content__input_text = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_text__OR__highlight));
const $if_content__setup = ($scope) => {
	$if_content__input_text._($scope);
	$if_content__highlight._($scope);
};
const $if_content__highlight = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_text__OR__highlight));
const $highlight2 = /*@__PURE__*/ _const(7, ($scope) => {
	$if_content__highlight($scope);
	$else_content__highlight($scope);
});
const $input_cursor__$global_theme = /*@__PURE__*/ _fill_global("b1", /*@__PURE__*/ _global_or(4, ($scope) => $highlight2($scope, $highlight($scope))), "theme");
const $input_cursor = /*@__PURE__*/ _const(3, $input_cursor__$global_theme);
const $if = /*@__PURE__*/ _if(0, "<div> </div>", "D ", $if_content__setup, "<span> </span>", "D ", $else_content__setup);
const $input_text = /*@__PURE__*/ _const(5, ($scope) => {
	$if($scope, $scope.f?.length > 2 ? 0 : 1);
	$if_content__input_text($scope);
	$else_content__input_text($scope);
});
const $highlight = _bind_global(_filled_id("b0 d"), ($scope) => function(text) {
	return text.replace($scope.d.test, (m) => `<b class=${$scope.$.theme}>${$scope.d.content((s) => s)}</b>`);
}, "theme");

// template.marko
const $catch_content__setup = ($scope) => {
	$input_text($scope.a, "axbx");
	$input_cursor($scope.a, {
		test: /x/g,
		content: $cursor
	});
};
const $catch_content = _content$1("a2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
const $cursor = /*@__PURE__*/ _register("a0", function(h) {
	return h("cursor");
});
