// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, n) => _text($scope["#text/0"], n);
const $catch_content = _content_resume("__tests__/template.marko_5*content", "<em>caught</em>");
const $placeholder_content = _content_resume("__tests__/template.marko_4*content", "<b>loading</b>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<i> </i>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_promise = /*@__PURE__*/ _closure_get("input_promise/6", ($scope) => $try_content2__await_promise($scope, $scope._._._.input_promise), "__tests__/template.marko_3_input_promise#0:4/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_promise#4/subscribers", 0);
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__open = /*@__PURE__*/ _closure_get("open/7", ($scope) => $try_content__if($scope, $scope._.open ? 0 : 1), "__tests__/template.marko_1_open#0:5/subscribe");
const $try_content__setup = $try_content__open;
const $open__closure = /*@__PURE__*/ _closure($try_content__open);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#5/fill", "open/5", $open__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content2__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
