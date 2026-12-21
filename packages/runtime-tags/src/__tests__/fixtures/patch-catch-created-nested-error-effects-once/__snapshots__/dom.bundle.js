// tags/wrap.marko
const $template = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// tags/panel.marko
function boom(error) {
	throw error;
}
const $wrap_content__message__script = _script("b7", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.content = (runs.content || 0) + 1;
		console.log("content", $scope._.g);
	}
});
const $wrap_content__message = /*@__PURE__*/ _closure_get_setup("b8", 7, ($scope) => {
	_text($scope.a, $scope._.g);
	$wrap_content__message__script($scope);
});
const $wrap_content = /*@__PURE__*/ _content$1("b6", "<s> </s>", "D ", $wrap_content__message);
const $for_content__text__script = _script("b4", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope.e] = (runs[$scope.e] || 0) + 1;
		console.log("row text", $scope.e);
	}
});
const $for_content__text = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.a, $scope.e);
	$for_content__text__script($scope);
});
const $for_content__message__OR__item__script = _script("b5", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope.c] = (runs[$scope.c] || 0) + 1;
		console.log("row", $scope.c, $scope._.g);
	}
});
const $for_content__message__OR__item = /*@__PURE__*/ _or_setup("b15", 3, ($scope) => {
	$for_content__text($scope, `${$scope.c}:${$scope._.g}`);
	$for_content__message__OR__item__script($scope);
});
const $for_content__message = /*@__PURE__*/ _register("b14", /*@__PURE__*/ _for_closure(1, $for_content__message__OR__item, 7));
const $for_content__setup = $for_content__message;
const $for_content__$params = /* @__PURE__ */ _const(2, $for_content__message__OR__item);
const $if_content__message__script = _script("b3", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.if = (runs.if || 0) + 1;
		console.log("if", $scope._.g);
	}
});
const $if_content__message = /*@__PURE__*/ _register("b12", /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_text($scope.a, $scope._.g);
	$if_content__message__script($scope);
}));
const $catch_content__if = /*@__PURE__*/ _if(0, "<i> </i>", "D ", $if_content__message);
const $catch_content__message__closure = /*@__PURE__*/ _closure($wrap_content__message);
const $catch_content__message = /*@__PURE__*/ _const(6, ($scope) => {
	$catch_content__if($scope, $scope.g ? 0 : 1);
	$if_content__message($scope);
	$for_content__message($scope);
	$catch_content__message__closure($scope);
});
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<u> </u>", "D ", $for_content__setup, $for_content__$params);
const $catch_content__setup = ($scope) => {
	$input_content_direct($scope.c, $wrap_content($scope));
	$catch_content__for($scope, [[1, 2]]);
};
const $catch_content__$params = ($scope, err) => $catch_content__message($scope, err?.message);
const $catch_content = _content$1("b2", /*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}`)($template), /*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&`)("D%l"), $catch_content__setup, $catch_content__$params);
const $try_content__input_error__OR__input_label = /*@__PURE__*/ _or_setup("b10", 1, ($scope) => _text($scope.a, $scope._.d ? boom($scope._.d) : $scope._.e));
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 6, $try_content__input_error__OR__input_label);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));
