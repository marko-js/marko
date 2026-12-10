// tags/reader.marko
const $template = "<button class=call>call</button><pre></pre>";
const $walks = " b b";
const $setup$1 = [[]];
_shells({ b: "b; b ;<button class=call>call</button><pre></pre>" });
var reader_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_fn = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}<pre></pre>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b0", 1, ($fg__input_fn || $fg__input_label) && ($cg__input_fn || $cg__input_label ? 2 : 1), (($fg__input_fn ? " e" : "") + ($fg__input_label ? " f" : "")).slice(1), (!$cg__input_fn || !$cg__input_label) && "b1", $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.fn,
		f: input.label
	}) || ($fg__input_fn && _patch_write($scope0_id, "xe", input.fn, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `0&b/${_w0}&`)($walks)};${((_w0) => `<output id=out></output>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Make = { content: _content("a1", ({ title }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "xc", title, !_server_guard($scope1_reason, 0));
		const $return = { nested: { go: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "a0", $scope1_id) } }.nested;
		_scope($scope1_id, { c: title });
		return $return;
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $ui__input_title && 1);
	let r = Make.content({ title: input.title });
	$ui__input_title && _var($scope0_id, "b", $childScope, "a2");
	_patch_child_end();
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 3 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	reader_default({
		fn: r.go,
		label: input.title
	});
	_patch_child_end();
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
