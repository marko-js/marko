// template.marko
function boom() {
	throw new Error("inner placeholder");
}
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $placeholder_content2__setup = ($scope) => _text($scope.a, boom());
const $placeholder_content2 = _content("a0", "<u>inner loading <!></u>", "Db%", $placeholder_content2__setup);
const $await_content = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content2__setup = ($scope) => {
	$await_content($scope);
	$try_content2__await_promise($scope, resolveAfter("inner", 1));
};
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a2", "<b> </b>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content("a1", "<i>outer loading</i>");
const $try_content__try = /*@__PURE__*/ _try(0, "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
const $await_content2 = /*@__PURE__*/ _await_content(1, "<div> </div>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $try_content__setup = ($scope) => {
	$await_content2($scope);
	$try_content__try($scope);
	$try_content__await_promise($scope, resolveAfter("outer", 2));
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content, $catch_content));
const $show = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
