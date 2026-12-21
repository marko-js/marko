// child.marko
const $template = "<span>loaded</span>";
const $walks = "b";
const $setup = ($_) => {};
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "b");

// fail.marko
const $template = "<span>child</span>";
const $walks = "b";
const $setup = ($_) => {};
throw new Error("load failed");
var fail_default = /*@__PURE__*/ _template("__tests__/fail.marko", $template, "b", $setup);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Fail_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:fail.marko.setup.mjs"));
const $await_content2__count = /*@__PURE__*/ _let("count/6", ($scope) => _text($scope["#text/3"], $scope.count));
const $await_content2__text = /*@__PURE__*/ _let("text/7", ($scope) => _attr_input_value($scope, "#input/0", $scope.text, $valueChange2($scope)));
const $await_content2__setup__script = _script("__tests__/template.marko/effect#9", ($scope) => {
	_attr_input_value_script($scope, "#input/0");
	_on($scope["#button/1"], "click", function() {
		$await_content2__count($scope, +$scope.count + 1);
	});
});
const $await_content2__setup = ($scope) => {
	$await_content2__count($scope, 0);
	$await_content2__text($scope, "ok");
	$await_content2__setup__script($scope);
};
const $await_content2__$params = ($scope, value) => _text($scope["#text/2"], value);
const $if_content2__setup = ($scope) => $load_Fail_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#8", "<em> </em>", "D ", 0, $catch_content__$params);
const $placeholder_content2 = _content_resume("__tests__/template.marko/content#7", "loading");
const $await_content__count = /*@__PURE__*/ _let("count/6", ($scope) => _text($scope["#text/3"], $scope.count));
const $await_content__text = /*@__PURE__*/ _let("text/7", ($scope) => _attr_input_value($scope, "#input/0", $scope.text, $valueChange($scope)));
const $await_content__setup__script = _script("__tests__/template.marko/effect#6", ($scope) => {
	_attr_input_value_script($scope, "#input/0");
	_on($scope["#button/1"], "click", function() {
		$await_content__count($scope, +$scope.count + 1);
	});
});
const $await_content__setup = ($scope) => {
	$await_content__count($scope, 0);
	$await_content__text($scope, "ok");
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, value) => _text($scope["#text/2"], value);
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $placeholder_content = _content_resume("__tests__/template.marko/content#5", "loading");
const $try_content3__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content2__setup);
const $try_content3__show = /*@__PURE__*/ _closure_get("show/3", ($scope) => $try_content3__if($scope, $scope._._.show ? 0 : 1), ($scope) => $scope._._, "__tests__/template.marko/subscribe/show#4");
const $try_content3__setup = $try_content3__show;
const $try_content2__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content3__setup, 0, $catch_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<input><button><!> <!></button>", " b D%c%", $await_content2__setup);
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__try($scope);
	$try_content2__await_promise($scope, resolveAfter("caught", 2));
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get("show/3", ($scope) => $try_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko/subscribe/show#3");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<input><button><!> <!></button>", " b D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $try_content__setup = ($scope) => {
	$try_content__show($scope);
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("ok", 2));
};
const $show__closure = /*@__PURE__*/ _closure($try_content__show, $try_content3__show);
const $show = /*@__PURE__*/ _let("show/2", $show__closure);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!><!>", "b%b%", $try_content2__setup, $placeholder_content2);
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => requestAnimationFrame(() => {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$try($scope);
	$try2($scope);
	$setup__script($scope);
}
const $valueChange2 = ($scope) => function(next) {
	if (next.length < 5) $await_content2__text($scope, next);
};
const $valueChange = ($scope) => function(next) {
	if (next.length < 5) $await_content__text($scope, next);
};
_resumed["__tests__/template.marko/fn/$valueChange2#1"] = $valueChange2;
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];

// v:fail.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
