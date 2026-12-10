// tags/item.marko
_shells({ d: "d;D ;<em> </em>" });
var item_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {});
});

// tags/host.marko
_shells({ c: "c;b%;<!><!><!>" });
var host_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_frame__OR__input_item__OR__input_label = _unfilled_if($scope0_reason, 3), $fg__input_frame = _filled_guard($scope0_reason, 4), $fg__input_item = _filled_guard($scope0_reason, 5), $fg__input_label = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.frame, {
		item: input.item,
		label: input.label
	}, 1, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3, 0, 4);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6)) && _patch_render($scope0_id, "c0", (($fg__input_frame ? " d" : "") + ($fg__input_item ? " e" : "") + ($fg__input_label ? " f" : "")).slice(1), $scope0_reason, 3);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_frame__OR__input_item__OR__input_label && input.frame,
		e: _write_if($scope0_reason, 1) && $ui__input_frame__OR__input_item__OR__input_label && input.item,
		f: _write_if($scope0_reason, 0) && $ui__input_frame__OR__input_item__OR__input_label && input.label
	}) || ($fg__input_frame && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.frame, !_server_guard($scope0_reason, 4)), $fg__input_item && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.item, !_server_guard($scope0_reason, 5)), $fg__input_label && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 6)));
});

// tags/frame.marko
_shells({ b: "b !b0; bD%;<button>clear</button><section><!></section>" });
var frame_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let T = input.item;
	_html(`<button>clear</button>${_el_mark($scope0_id, "a")}<section>`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : T, { label: input.label });
	_html("</section>");
	_script($scope0_id, "b0");
	!_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b1", $fg__input_label && "f");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "b2", T);
	_scope($scope0_id, {
		f: input.label,
		g: _write_if($scope0_reason, 2) && T
	}) || $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2));
});

// template.marko
_shells({ a: "a;b%;<!><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_framed__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_framed = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.framed ? host_default : null, {
		frame: frame_default,
		item: item_default,
		label: input.label
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a0", (($fg__input_framed ? " d" : "") + ($fg__input_label ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_framed__OR__input_label && input.framed,
		e: _write_if($scope0_reason, 1) && $ui__input_framed__OR__input_label && input.label
	}) || ($fg__input_framed && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.framed, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
