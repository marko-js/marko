// tags/echo.marko
var echo_default = _template("__tests__/tags/echo.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input;
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Foo = { content: _content("__tests__/template.marko/content#10", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = input;
		return $return;
	}, $scope0_id) };
	let b = input.x;
	let attr = echo_default({
		v: b,
		self: _resume_scoped(() => attr, "__tests__/template.marko/fn/$self#0", $scope0_id)
	});
	let spread = echo_default({
		v: b,
		self: _resume_scoped(() => spread, "__tests__/template.marko/fn/$anonymous#1", $scope0_id)
	});
	let tag = echo_default({
		v: b,
		item: attrTag({ self: _resume_scoped(() => tag, "__tests__/template.marko/fn/$self2#2", $scope0_id) })
	});
	let $item;
	if (input.show) {
		$item = attrTag({ self: _resume_scoped(() => held, "__tests__/template.marko/fn/$self3#3", $scope0_id) });
	}
	const $childScope = _peek_scope_id();
	let held = echo_default({
		v: b,
		item: $item
	});
	$wi__input_show && _var($scope0_id, "#scopeOffset/7", $childScope, "__tests__/template.marko/var/held#7");
	let arg = echo_default({
		v: b,
		self: _resume_scoped(() => arg, "__tests__/template.marko/fn/$anonymous2#4", $scope0_id)
	});
	let def = Foo.content({
		v: b,
		self: _resume_scoped(() => def, "__tests__/template.marko/fn/$self4#5", $scope0_id)
	});
	const $inputshowEchonull_scope = _peek_scope_id();
	let dyn = _dynamic_tag($scope0_id, "#text/12", input.show ? echo_default : null, {
		v: b,
		self: _resume_scoped(() => dyn, "__tests__/template.marko/fn/$self5#6", $scope0_id)
	}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/13", $inputshowEchonull_scope, "__tests__/template.marko/var/dyn#8");
	_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope0_id, "#button/15")}`);
	_script($scope0_id, "__tests__/template.marko/effect#9");
	_scope($scope0_id, {
		b: $wi__input_show && b,
		attr,
		spread,
		tag,
		held,
		arg,
		def,
		dyn,
		"#childScope/6": $wi__input_show && _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		b: "5:6",
		attr: "6:7",
		spread: "7:7",
		tag: "8:7",
		held: "11:7",
		arg: "16:7",
		def: "17:6",
		dyn: "18:30"
	});
}, 1);
