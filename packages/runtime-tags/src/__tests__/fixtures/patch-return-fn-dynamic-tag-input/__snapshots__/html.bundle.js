// tags/make.marko
_shells({ c: "c," });
var make_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "c0", $scope0_id);
	_scope($scope0_id, { c: input.title });
	return $return;
});

// tags/host.marko
const $template = "<!><!><button class=call>call</button><pre></pre>";
const $walks = "b1b b b";
const $setup$1 = [[]];
_shells({ b: "b;b1b b ;<!><!><button class=call>call</button><pre></pre>" });
var host_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputtag_scope = _peek_scope_id();
	let fn = _dynamic_tag($scope0_id, "a", input.tag, { title: input.title }, 1, 0, 0, 1, $scope0_reason, 0, 0, 1, void 0, "b0");
	_var($scope0_id, "b", $inputtag_scope, "b0");
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "c")}<pre></pre>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "b1");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b2", (($fg__input_tag ? " g" : "") + ($fg__input_title ? " h" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_title && input.tag,
		h: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_title && input.title,
		j: fn
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.title, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&`)($walks)};${((_w0) => `<output id=out></output>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	host_default({
		tag: make_default,
		title: input.title
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
