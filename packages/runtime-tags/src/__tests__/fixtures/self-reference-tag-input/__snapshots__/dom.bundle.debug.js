// tags/echo.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => _return($scope, $scope.input));
var echo_default = /*@__PURE__*/ _template("__tests__/tags/echo.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `<!>${_w0}${_w1}${_w2}${_w3}${_w4}<!><p> </p><button>log</button>`)("", "", "", "", "");
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `0${_w0}&0${_w1}&0${_w2}&0${_w3}&0${_w4}&0&b1bD l b`)("", "", "", "", "");
const $Foo_content__input = /*@__PURE__*/ _const("input", ($scope) => _return($scope, $scope.input));
const $Foo_content__$params = ($scope, $params2) => $Foo_content__input($scope, $params2[0]);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/12", 0, ($_) => $dyn);
const $input_show__OR__b = /*@__PURE__*/ _or(21, ($scope) => {
	let $item;
	if ($scope.input_show) {
		$item = attrTag({ self: $self3($scope) });
	}
	$input$1($scope["#childScope/6"], {
		v: $scope.b,
		item: $item
	});
	$dynamicTag($scope, $scope.input_show ? echo_default : null, ($_) => ({
		v: $scope.b,
		self: $self5($scope)
	}));
});
const $b = /*@__PURE__*/ _let("b/20", ($scope) => {
	$input$1($scope["#childScope/0"], {
		v: $scope.b,
		self: $self($scope)
	});
	$input$1($scope["#childScope/2"], {
		v: $scope.b,
		self: $anonymous($scope)
	});
	$input$1($scope["#childScope/4"], {
		v: $scope.b,
		item: attrTag({ self: $self2($scope) })
	});
	$input$1($scope["#childScope/8"], {
		v: $scope.b,
		self: $anonymous2($scope)
	});
	$Foo_content__input($scope["#childScope/10"], {
		v: $scope.b,
		self: $self4($scope)
	});
	_text($scope["#text/14"], $scope.b);
	$input_show__OR__b($scope);
});
const $input_x = $b;
const $attr = /*@__PURE__*/ _const("attr");
const $spread = /*@__PURE__*/ _const("spread");
const $tag = /*@__PURE__*/ _const("tag");
const $held = _var_resume("__tests__/template.marko/var/held#7", /*@__PURE__*/ _const("held"));
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__OR__b);
const $arg = /*@__PURE__*/ _const("arg");
const $def = /*@__PURE__*/ _const("def");
const $dyn = _var_resume("__tests__/template.marko/var/dyn#8", /*@__PURE__*/ _const("dyn"));
const $setup__script = _script("__tests__/template.marko/effect#9", ($scope) => _on($scope["#button/15"], "click", function() {
	console.log($scope.attr.self() === $scope.attr, $scope.spread.self() === $scope.spread, $scope.tag.item.self() === $scope.tag, $scope.held.item.self() === $scope.held, $scope.arg.self() === $scope.arg, $scope.def.self() === $scope.def, $scope.dyn.self() === $scope.dyn);
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $attr);
	_var($scope, "#childScope/2", $spread);
	_var($scope, "#childScope/4", $tag);
	_var($scope, "#childScope/6", $held);
	_var($scope, "#childScope/8", $arg);
	_var($scope, "#childScope/10", $def);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_show($scope, input.show);
};
const $self5 = ($scope) => () => $scope.dyn;
const $self3 = ($scope) => () => $scope.held;
const $self4 = ($scope) => () => $scope.def;
const $anonymous2 = ($scope) => () => $scope.arg;
const $self2 = ($scope) => () => $scope.tag;
const $anonymous = ($scope) => () => $scope.spread;
const $self = ($scope) => () => $scope.attr;
_resumed["__tests__/template.marko/fn/$self5#6"] = $self5;
_resumed["__tests__/template.marko/fn/$self3#3"] = $self3;
_resumed["__tests__/template.marko/fn/$self4#5"] = $self4;
_resumed["__tests__/template.marko/fn/$anonymous2#4"] = $anonymous2;
_resumed["__tests__/template.marko/fn/$self2#2"] = $self2;
_resumed["__tests__/template.marko/fn/$anonymous#1"] = $anonymous;
_resumed["__tests__/template.marko/fn/$self#0"] = $self;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
