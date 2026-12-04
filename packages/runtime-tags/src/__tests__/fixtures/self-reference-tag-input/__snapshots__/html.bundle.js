// tags/echo.marko
var echo_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input;
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Foo = { content: _content("a7", (input) => {
		_scope_id();
		_scope_reason();
		return input;
	}, $scope0_id) };
	let b = input.x;
	let attr = echo_default({
		v: b,
		self: _resume_scoped(() => attr, "a0", $scope0_id)
	});
	let spread = echo_default({
		v: b,
		self: _resume_scoped(() => spread, "a1", $scope0_id)
	});
	let tag = echo_default({
		v: b,
		item: attrTag({ self: _resume_scoped(() => tag, "a2", $scope0_id) })
	});
	let $item;
	if (input.show) $item = attrTag({ self: _resume_scoped(() => held, "a3", $scope0_id) });
	const $childScope = _peek_scope_id();
	let held = echo_default({
		v: b,
		item: $item
	});
	$wi__input_show && _var($scope0_id, "h", $childScope, "a8");
	let arg = echo_default({
		v: b,
		self: _resume_scoped(() => arg, "a4", $scope0_id)
	});
	let def = Foo.content({
		v: b,
		self: _resume_scoped(() => def, "a5", $scope0_id)
	});
	const $inputshowEchonull_scope = _peek_scope_id();
	let dyn = _dynamic_tag($scope0_id, "m", input.show ? echo_default : null, {
		v: b,
		self: _resume_scoped(() => dyn, "a6", $scope0_id)
	});
	_var($scope0_id, "n", $inputshowEchonull_scope, "a9");
	_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope0_id, "p")}`);
	_script($scope0_id, "a10");
	_scope($scope0_id, {
		u: $wi__input_show && b,
		w: attr,
		x: spread,
		y: tag,
		z: held,
		a0: arg,
		a1: def,
		a2: dyn,
		g: $wi__input_show && _existing_scope($childScope)
	});
}, 1);
