// template.marko
const $template = "<button class=show>show</button><button class=inc>inc</button><!><!>";
const $walks = " b b%c";
function boom(message) {
	throw new Error(message);
}
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], boom("body " + value));
const $catch_content__setup = ($scope) => _text($scope["#text/0"], boom("catch"));
const $catch_content = _content_resume("__tests__/template.marko/content#4", "<i>caught <!></i>", "Db%", $catch_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("late", 1));
};
const $placeholder_content__n__script = _script("__tests__/template.marko/effect/n#2", ($scope) => document.body.dataset.placeholderEffect = String($scope._._.n));
const $placeholder_content__n = /*@__PURE__*/ _closure_get("n/5", ($scope) => {
	_text($scope["#text/0"], $scope._._.n);
	$placeholder_content__n__script($scope);
}, ($scope) => $scope._._, "__tests__/template.marko/subscribe/n#3");
const $placeholder_content__setup = $placeholder_content__n;
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "<b>loading <!></b>", "Db%", $placeholder_content__setup);
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $n__closure = /*@__PURE__*/ _closure($placeholder_content__n);
const $n = /*@__PURE__*/ _let("n/4", $n__closure);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$show($scope, true);
	});
	_on($scope["#button/1"], "click", function() {
		$n($scope, +$scope.n + 1);
	});
});
function $setup($scope) {
	$show($scope, false);
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
