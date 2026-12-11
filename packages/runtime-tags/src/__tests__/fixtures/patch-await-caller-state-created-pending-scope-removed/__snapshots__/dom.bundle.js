// tags/show-await.marko
const $template = "<!><!><!>";
const $catch_content = _content$1("b2", "<i>caught</i>");
const $try_content__x = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, $scope._.c), "b1");
const $try_content__setup__script = _script("b0", ($scope) => document.getElementById("out").textContent += "mounted");
const $try_content__setup = ($scope) => {
	$try_content__x($scope);
	$try_content__setup__script($scope);
};
const $await_content__setup = /* @__PURE__ */ _try(0, "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $setup = $await_content;
const $input_promise = $await_promise;

// template.marko
const $if_content2__p = /*@__PURE__*/ _closure_get(12, ($scope) => $input_promise($scope.a, $scope._._.i), "a0", ($scope) => $scope._._);
const $if_content2__setup = ($scope) => {
	$if_content2__p($scope);
	$setup($scope.a);
};
const $if_content__if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content2__setup);
const $if_content__input_show = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $if_content__if($scope, $scope._.h ? 0 : 1), "a1");
const $if_content__setup = $if_content__input_show;
const $p = /*@__PURE__*/ _fill_let("a3", 8, /* @__PURE__ */ _closure($if_content2__p));
const $resolve = /*@__PURE__*/ _fill_let("a4", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $if = /*@__PURE__*/ _if(3, "<!><!><!>", "b%", $if_content__setup);
const $keep = /*@__PURE__*/ _fill_let("a5", 10, ($scope) => $if($scope, $scope.k ? 0 : 1));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
	_on($scope.c, "click", function() {
		$keep($scope, false);
	});
});
