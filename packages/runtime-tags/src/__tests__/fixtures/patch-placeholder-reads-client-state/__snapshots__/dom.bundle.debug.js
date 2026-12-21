// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $if_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#5", "n/8", ($scope) => _text($scope["#text/0"], $scope._._.n), ($scope) => $scope._._);
const $if_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => {
	{
		const main = document.querySelector("main");
		main.dataset.ph = String(+(main.dataset.ph || 0) + 1);
	}
});
const $if_content__setup = ($scope) => {
	$if_content__n($scope);
	$if_content__setup__script($scope);
};
const $placeholder_content__if = /*@__PURE__*/ _if("#text/0", "<b>ph <!></b>", "Db%", $if_content__setup);
const $placeholder_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#3", "n/8", ($scope) => $placeholder_content__if($scope, $scope._.n ? 0 : 1));
const $placeholder_content__setup = $placeholder_content__n;
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "<p>loading</p><!><!>", "b%", $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#1", "input_promise/7", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $n__closure = /*@__PURE__*/ _closure($placeholder_content__n, $if_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#6", /*@__PURE__*/ _fill_let("n/6", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	$n__closure($scope);
}));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
