// tags/rows.marko
const $template = "<!><!><!>";
const $for_content__input_error__OR__input_label__OR__item__script = _script_patch(_filled_id("c0 ^d ^e"), ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[`row${$scope.c}`] = (runs[`row${$scope.c}`] || 0) + 1;
		console.log("row", $scope.c, String($scope._.d), $scope._.e);
	}
});
const $for_content__input_error__OR__input_label__OR__item = /*@__PURE__*/ _or_setup("c2", 3, $for_content__input_error__OR__input_label__OR__item__script, 2);
const $for_content__input_error = /*@__PURE__*/ _for_closure(0, $for_content__input_error__OR__input_label__OR__item, 5);
const $for_content__setup = ($scope) => {
	$for_content__input_error._($scope);
	$for_content__input_label._($scope);
};
const $for_content__input_label = /*@__PURE__*/ _for_closure(0, $for_content__input_error__OR__input_label__OR__item, 6);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<u> </u>", "D ", $for_content__setup, /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$for_content__input_error__OR__input_label__OR__item($scope);
}));
function $setup($scope) {
	$for($scope, [[1, 2]]);
}
const $input_error = /*@__PURE__*/ _const(3, $for_content__input_error);
const $input_label$1 = /*@__PURE__*/ _const(4, $for_content__input_label);

// tags/panel.marko
const $Message_content__walks = "D l";
const $Message_content__template = "<em> </em>";
const $Message_content__text__script = _script_patch(_filled_id("b5 d"), ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.define = (runs.define || 0) + 1;
		console.log("define", $scope.d);
	}
});
const $Message_content__text = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$Message_content__text__script($scope);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $input_label$1($scope.a, $scope._.d), 0, "b6", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__input_content($scope);
	$setup($scope.a);
};
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(2);
const $catch_content__input_content = /*@__PURE__*/ _closure_get_setup("b2", 7, ($scope) => $catch_content__dynamicTag($scope, $scope._.e), 0, "b7", 0);
const $catch_content__err = ($scope, err) => {
	$input_error($scope.a, err);
	$Message_content__text($scope.b, String(err));
};
const $catch_content = _content$1("b0", /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!><!>`)($template, $Message_content__template), /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&%c`)("b%c", $Message_content__walks), $catch_content__setup, $catch_content__err);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $panel_content__label__script = _script("a2", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.content = (runs.content || 0) + 1;
		console.log("content", $scope._.f);
	}
});
const $panel_content__label = /*@__PURE__*/ _closure_get_setup("a3", 6, ($scope) => {
	_text($scope.a, $scope._.f);
	$panel_content__label__script($scope);
});
const $panel_content = _content$1("a1", "<i> </i>", "D ", $panel_content__label);
const $label__closure = /*@__PURE__*/ _closure($panel_content__label);
const $label = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, ($scope) => {
	$input_label($scope.b, $scope.f);
	$label__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));
