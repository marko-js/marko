// tags/make.marko
const $setup$2 = [[]];
_shells({ b: "b," });
var make_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input.title, !_server_guard($scope0_reason, 0));
	const { actions } = { actions: { save: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "b0", $scope0_id) } };
	const $return = actions;
	_scope($scope0_id, { c: input.title });
	return $return;
});

// tags/reader.marko
const $template = "<button class=call>call</button><pre></pre>";
const $walks = " b b";
const $setup$1 = [[]];
_shells({ c: "c; b ;<button class=call>call</button><pre></pre>" });
var reader_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_fn = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}<pre></pre>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "c0", 1, ($fg__input_fn || $fg__input_label) && ($cg__input_fn || $cg__input_label ? 2 : 1), (($fg__input_fn ? " e" : "") + ($fg__input_label ? " f" : "")).slice(1), (!$cg__input_fn || !$cg__input_label) && "c1", $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.fn,
		f: input.label
	}) || ($fg__input_fn && _patch_write($scope0_id, "xe", input.fn, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$2],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `0${_w0}&b/${_w1}&`)("", $walks)};${((_w0, _w1) => `<output id=out></output>${_w0}${_w1}`)("", $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $ui__input_title && 1);
	let a = make_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 3 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	reader_default({
		fn: a.save,
		label: input.title
	});
	_patch_child_end();
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
