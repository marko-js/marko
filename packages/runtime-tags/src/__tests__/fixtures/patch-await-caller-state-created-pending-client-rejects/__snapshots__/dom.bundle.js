// tags/show-await.marko
const $catch_content$1 = _content$1("b2", "<i>caught</i>");
const $try_content__x = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, $scope._.c), "b1");
const $try_content__setup__script = _script("b0", ($scope) => document.getElementById("out").textContent += "mounted");
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a2", "<em> </em>", "D ", 0, $catch_content__$params);
const $if_content__p = /*@__PURE__*/ _closure_get(10, ($scope) => $input_promise($scope.a, $scope._._.h), "a0", ($scope) => $scope._._);
const $p = /*@__PURE__*/ _fill_let("a6", 7, /* @__PURE__ */ _closure($if_content__p));
const $reject = /*@__PURE__*/ _fill_let("a7", 8, ($scope) => _attr($scope.b, "disabled", !$scope.i));
const $setup__script = _script("a5", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((_, r) => {
			$reject($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.i(/* @__PURE__ */ new Error("no"));
	});
});
