// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content3__$params = ($scope, z) => _text($scope["#text/0"], z);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_4*content", "<u>caught</u>");
const $await_content3 = /*@__PURE__*/ _await_content("#text/0", "<i> </i>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content3__$params);
const $try_content__input_deep = /*@__PURE__*/ _closure_get("input_deep/9", ($scope) => $try_content__await_promise($scope, $scope._._._.input_deep), "__tests__/tags/show-await.marko_3_input_deep#0:6/subscribe", ($scope) => $scope._._._);
const $try_content__setup = ($scope) => {
	$try_content__input_deep($scope);
	$await_content3($scope);
};
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/0"], $scope._._.input_label), "__tests__/tags/show-await.marko_2_input_label#0:4/subscribe", ($scope) => $scope._._);
const $await_content2__try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__try($scope);
};
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe");
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/2", "<b><!>:<!></b><!><!>", "D%c%l%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/8", ($scope) => $await_content__await_promise($scope, $scope._.input_inner), "__tests__/tags/show-await.marko_1_input_inner#0:5/subscribe");
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p><!><!>", "D%c%l%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
	$input_inner$1($scope, input.inner);
	$input_deep$1($scope, input.deep);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $await_content2__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner$1 = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
const $input_deep__closure = /*@__PURE__*/ _closure($try_content__input_deep);
const $input_deep$1 = /*@__PURE__*/ _const("input_deep", $input_deep__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle-p>settle p</button><button class=settle-q>settle q</button><!><!>";
const $walks = " b b b%c";
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:10/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__p._($scope);
	$if_content__q._($scope);
	$if_content__d._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:11/setup");
const $if_content__q = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_inner$1($scope["#childScope/0"], $scope._.q), "__tests__/template.marko_1_q#0:12/setup");
const $if_content__d = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_deep$1($scope["#childScope/0"], $scope._.d), "__tests__/template.marko_1_d#0:13/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#11/fill", "p/11", $if_content__p);
const $input_promise = $p;
const $q = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_q#12/fill", "q/12", $if_content__q);
const $input_inner = $q;
const $d = _fill_let_resume("__tests__/template.marko_0_d#13/fill", "d/13", $if_content__d);
const $input_deep = $d;
const $resolveP = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolveP#14/fill", "resolveP/14");
const $resolveQ = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolveQ#15/fill", "resolveQ/15");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolveP($scope, r);
		}));
		$q($scope, new Promise((r) => {
			$resolveQ($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolveP("P");
	});
	_on($scope["#button/2"], "click", function() {
		$scope.resolveQ("Q");
	});
});
function $setup($scope) {
	$resolveP($scope);
	$resolveQ($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/3", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_inner($scope, input.inner);
	$input_deep($scope, input.deep);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
