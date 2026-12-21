// tags/later.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $n__script = _script("__tests__/tags/later.marko/effect/n#0", ($scope) => console.log(`effect ${$scope.n}`));
const $n = /*@__PURE__*/ _fill("__tests__/tags/later.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/2", ($scope) => {
	_text($scope["#text/1"], seen(`later ${$scope.n}`));
	$n__script($scope);
}));
const $setup__script$1 = _script("__tests__/tags/later.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$2($scope) {
	$n($scope, 1);
	$setup__script$1($scope);
}
var later_default = /*@__PURE__*/ _template("__tests__/tags/later.marko", $template$2, $walks$2, $setup$2);

// tags/boundary.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/boundary.marko/content#1", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $try_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/boundary.marko/subscribe/input_content#0", "input_content/4", ($scope) => $try_content__dynamicTag($scope, $scope._.input_content));
const $try_content__setup$1 = $try_content__input_content;
const $try$1 = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup$1, 0, $catch_content);
const $setup$1 = $try$1;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content__closure = /*@__PURE__*/ _closure($try_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var boundary_default = /*@__PURE__*/ _template("__tests__/tags/boundary.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(message) {
	throw new Error(message);
}
const $if_content3__setup = ($scope) => $setup$2($scope["#childScope/0"]);
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom("first"));
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_resume("__tests__/template.marko/fill/open#14", /*@__PURE__*/ _fill_let("open/1", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1)));
const $if_content__setup = ($scope) => $if_content__open($scope, true);
const $placeholder_content = _content_resume("__tests__/template.marko/content#8", "<em>loading</em>");
const $await_content2__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#6", "input_msg/11", ($scope) => _text($scope["#text/0"], $scope._._._.input_msg), ($scope) => $scope._._._);
const $await_content2__setup = ($scope) => {
	$await_content2__input_msg($scope);
	$await_content2__input_show($scope);
};
const $await_content2__if = /*@__PURE__*/ _if("#text/1", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2), $if_content3__setup);
const $await_content2__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#7", "input_show/12", ($scope) => $await_content2__if($scope, $scope._._._.input_show ? 0 : 1), ($scope) => $scope._._._);
const $await_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#4", "input_msg/11", ($scope) => _text($scope["#text/0"], $scope._._._.input_msg), ($scope) => $scope._._._);
const $await_content__setup = ($scope) => {
	$await_content__input_msg($scope);
	$await_content__input_show($scope);
};
const $await_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $await_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#5", "input_show/12", ($scope) => $await_content__if($scope, $scope._._._.input_show ? 0 : 1), ($scope) => $scope._._._);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<div id=first> </div><!><!>", "D l%", $await_content__setup);
const $boundary_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $boundary_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#2", "input_promise/10", ($scope) => $boundary_content__await_promise($scope, $scope._._.input_promise), ($scope) => $scope._._);
const $boundary_content__setup = ($scope) => {
	$boundary_content__input_promise($scope);
	$boundary_content__input_promise2($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<div id=second> </div><!><!>", "D l%", $await_content2__setup);
const $boundary_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1");
const $boundary_content__input_promise2 = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise2#3", "input_promise2/13", ($scope) => $boundary_content__await_promise2($scope, $scope._._.input_promise2), ($scope) => $scope._._);
const $boundary_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<!><!><!><!>", "b%b%", $boundary_content__setup);
const $try_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $boundary_content($scope));
};
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#9", /*@__PURE__*/ _fill_let("count/9", ($scope) => _text($scope["#text/1"], $scope.count)));
const $try = /*@__PURE__*/ _try("#text/2", /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$1), /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c"), $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_msg($scope, input.msg);
	$input_show($scope, input.show);
	$input_promise2($scope, input.promise2);
};
const $input_promise__closure = /*@__PURE__*/ _closure($boundary_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($await_content__input_msg, $await_content2__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
const $input_show__closure = /*@__PURE__*/ _closure($await_content__input_show, $await_content2__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_promise2__closure = /*@__PURE__*/ _closure($boundary_content__input_promise2);
const $input_promise2 = /*@__PURE__*/ _const("input_promise2", $input_promise2__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
