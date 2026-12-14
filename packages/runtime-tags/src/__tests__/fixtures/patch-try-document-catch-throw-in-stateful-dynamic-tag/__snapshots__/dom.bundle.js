// template.marko
function len(data) {
	return data.label.length;
}
const $catch_content = _content$1("a4", "caught");
const $Short_content = _content$1("a2", "<p>short</p>");
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $try_content__Full__OR__Short__OR__full = /*@__PURE__*/ _or(1, ($scope) => $try_content__dynamicTag($scope, $scope._.h ? $scope._.f : $scope._.g), "a9", 2);
const $try_content__full = /*@__PURE__*/ _closure_get(11, $try_content__Full__OR__Short__OR__full, "a3");
const $Full_content__input_data = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, len($scope._.e)), "a1", 0, "a6", 0);
const $Full_content = _content$1("a0", "<p> </p>", "D ", $Full_content__input_data);
const $full = /*@__PURE__*/ _fill_let("a7", 7, /* @__PURE__ */ _closure($try_content__full));
const $setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$full($scope, !$scope.h);
}));
