// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", "<i>caught</i>");
const $try_content__x = /*@__PURE__*/ _closure_get("x/3", ($scope) => _text($scope["#text/0"], $scope._.x), "__tests__/tags/show-await.marko_2_x#1:2/subscribe");
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => document.getElementById("out").textContent += "mounted");
const $try_content__setup = ($scope) => {
	$try_content__x($scope);
	$try_content__setup__script($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($try_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=drop>drop</button><output id=out></output><!><!>";
const $walks = " b b c%c";
const $if_content2__p = /*@__PURE__*/ _closure_get("p/12", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._._.p), "__tests__/template.marko_2_p#0:8/subscribe", ($scope) => $scope._._);
const $if_content2__setup = ($scope) => {
	$if_content2__p($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content2__setup);
const $if_content__input_show = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $if_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:7/setup");
const $if_content__setup = $if_content__input_show;
const $p__closure = /*@__PURE__*/ _closure($if_content2__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $if = /*@__PURE__*/ _if("#text/3", "<!><!><!>", "b%", $if_content__setup);
const $keep = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_keep#10/fill", "keep/10", ($scope) => $if($scope, $scope.keep ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
	_on($scope["#button/2"], "click", function() {
		$keep($scope, false);
	});
});
function $setup($scope) {
	$resolve($scope);
	$keep($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
const $input_show = /*@__PURE__*/ _const("input_show", $if_content__input_show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
