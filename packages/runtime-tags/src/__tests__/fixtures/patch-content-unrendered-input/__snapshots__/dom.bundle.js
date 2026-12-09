// tags/panel.marko
const $template = "<ul></ul>";
const $for_content__$params = ($scope, row) => _text($scope.a, row?.name);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<li> </li>", "D ", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows]);

// template.marko
const $wrapper_content__input_bodyText = /*@__PURE__*/ _closure_get(14, ($scope) => _text($scope.a, $scope._.k), "a4", 0, "a9", 0);
const $wrapper_content = _content$1("a5", "<p> </p>", "D ", $wrapper_content__input_bodyText);
const $guest_content__input_guestText = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.a, $scope._.i), "a1", 0, "a8", 0);
const $guest_content = _content$1("a3", "<p> </p>", "D ", $guest_content__input_guestText);
const $admin_content__input_rows = /*@__PURE__*/ _closure_get(12, ($scope) => $input_rows($scope.a, $scope._.h), "a0", 0, "a7", 0);
const $admin_content = _content$1("a2", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $admin_content__input_rows);
const $n = /*@__PURE__*/ _fill_let("a10", 11, ($scope) => _text($scope.b, $scope.l));
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.l + 1);
}));
