// tags/card.marko
const $template = "<span> </span><b> </b>";
const $walks = "D lD l";
const $input_v_name = ($scope, input_v_name) => _text($scope.a, input_v_name.toUpperCase());
const $input_label = ($scope, input_label) => _text($scope.b, input_label);
const $input_v = ($scope, input_v) => $input_v_name($scope, input_v?.name);

// template.marko
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => $input_label($scope.a, $scope._._.e), ($scope) => $scope._._, "a7", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => $input_v($scope.a, x);
const $await_content = /*@__PURE__*/ _await_content(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $catch_content__input_promise = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => $catch_content__await_promise($scope, $scope._.d), 0, "a5", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_promise($scope);
	$await_content($scope);
};
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a0", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
