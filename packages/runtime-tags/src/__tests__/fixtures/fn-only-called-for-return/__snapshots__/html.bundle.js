// tags/make.marko
var make_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	const get = () => "v:" + input.title;
	return get();
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const $childScope = _peek_scope_id();
	let x = make_default({ title: input.title });
	$wi__input_title && _var($scope0_id, "b", $childScope, "a0");
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		g: x,
		a: $wi__input_title && _existing_scope($childScope)
	});
}, 1);
