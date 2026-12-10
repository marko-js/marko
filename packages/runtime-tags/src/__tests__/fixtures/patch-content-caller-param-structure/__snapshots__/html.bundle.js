// tags/toggle-if.marko
const $template$4 = "<!><!><!>";
const $setup$5 = [[]];
_shells({
	e: "e;b%;<!><!><!>",
	e1: "e1;b%;<!><!><!>"
});
var toggle_if_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "e0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["e1"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "e0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_open && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// tags/toggle-for.marko
const $template$3 = "<!><!><!>";
const $setup$4 = [[]];
_shells({
	d: "d;b%;<!><!><!>",
	d1: "d1;b%;<!><!><!>"
});
var toggle_for_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_until(input.open ? 1 : 0, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "d0");
		_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "d1", $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "d0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_open && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// tags/toggle-tag.marko
const $template$2 = "<!><!><!>";
const $setup$3 = [[]];
_shells({
	f0: "f0;b%;<!><!><!>",
	f: "f;b%;<!><!><!>"
});
var toggle_tag_default = _template("f", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_open__OR__input_content = _write_if($scope0_reason, 0), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.open ? "div" : "section", {}, 10, _content("f0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
		$cg__input_content && _patch_render($scope1_id, "f1");
		$wi__input_open__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_content && "f1", $wg__input_content);
		$wg__input_content || $wi__input_open__OR__input_content && _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.content,
		f: _write_if($scope0_reason, 2) && $input_content__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "f2", "e");
});

// tags/param-host.marko
const $template$1 = /*@__PURE__*/ ((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}<!><!>`)($template$4, $template$3, $template$2);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&%c`)("b%c", "b%c", "b%c");
const $setup$2 = [
	[],
	[],
	["a>", $setup$5],
	["b>", $setup$4],
	["c>", $setup$3]
];
_shells({
	c6: "c6;Db%;<p>own <!></p>",
	c5: "c5;Db%;<p>tag <!></p>",
	c3: "c3;Db%;<p>for <!></p>",
	c1: "c1;Db%;<p>if <!></p>",
	c: [$setup$2, `;${((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&%c`)("b%c", "b%c", "b%c")};${((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}<!><!>`)($template$4, $template$3, $template$2)}`]
});
var param_host_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $uf__input_open = _updates_from($scope0_reason, 1), $wi__input_open__OR__input_label = _write_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	toggle_if_default({
		open: input.open,
		content: _content_resume("c1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<p>if ${_text_mark($scope1_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
			$cg__input_label && _patch_render($scope1_id, "c0");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, { _: $wi__input_open__OR__input_label && _scope_with_id($scope0_id) }), $cg__input_label && "c0", $wg__input_label);
			$wg__input_label || _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	toggle_for_default({
		open: input.open,
		content: _content_resume("c3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>for ${_text_mark($scope2_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
			$cg__input_label && _patch_render($scope2_id, "c2");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				_: $wi__input_open__OR__input_label && _scope_with_id($scope0_id),
				Ci: $wi__input_label && 1
			}), $cg__input_label && "c2", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope3 = _peek_scope_id($scope0_id, "c", 2);
	toggle_tag_default({
		open: input.open,
		content: _content_resume("c5", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<p>tag ${_text_mark($scope3_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
			$cg__input_label && _patch_render($scope3_id, "c4");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
				_: $wi__input_open__OR__input_label && _scope_with_id($scope0_id),
				Ci: $wi__input_label && 2
			}), $cg__input_label && "c4", $wg__input_label);
			$wg__input_label || _resume_branch($scope3_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_dynamic_tag($scope0_id, "d", _client_renders($scope0_reason, 1) ? 0 : input.open ? "div" : "section", {}, 26, _content("c6", () => {
		const $scope4_id = _scope_id();
		_scope_reason();
		_html(`<p>own ${_text_mark($scope4_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
		$cg__input_label && _patch_render($scope4_id, "c7");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: $wi__input_open__OR__input_label && _scope_with_id($scope0_id),
			Ci: $wi__input_label && 3
		}), $cg__input_label && "c7", $wg__input_label);
		$wg__input_label || _resume_branch($scope4_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.label,
		i: $wi__input_label && $input_label__closures,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2),
		c: _existing_scope($childScope3)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "c8", "h");
});

// tags/const-host.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}<!><!>`)($template$4, $template$3, $template$2);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&%c`)("b%c", "b%c", "b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$5],
	["b>", $setup$4],
	["c>", $setup$3]
];
_shells({
	b6: "b6;Db%;<p>own <!></p>",
	b5: "b5;Db%;<p>tag <!></p>",
	b3: "b3;Db%;<p>for <!></p>",
	b1: "b1;Db%;<p>if <!></p>",
	b: [$setup$1, `;${((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&%c`)("b%c", "b%c", "b%c")};${((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}<!><!>`)($template$4, $template$3, $template$2)}`]
});
var const_host_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $uf__input_open = _updates_from($scope0_reason, 1), $wi__input_open__OR__input_label = _write_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const show = input.open;
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	toggle_if_default({
		open: show,
		content: _content_resume("b1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<p>if ${_text_mark($scope1_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
			$cg__input_label && _patch_render($scope1_id, "b0");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, { _: $wi__input_open__OR__input_label && _scope_with_id($scope0_id) }), $cg__input_label && "b0", $wg__input_label);
			$wg__input_label || _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	toggle_for_default({
		open: show,
		content: _content_resume("b3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>for ${_text_mark($scope2_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
			$cg__input_label && _patch_render($scope2_id, "b2");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				_: $wi__input_open__OR__input_label && _scope_with_id($scope0_id),
				Cj: $wi__input_label && 1
			}), $cg__input_label && "b2", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope3 = _peek_scope_id($scope0_id, "c", 2);
	toggle_tag_default({
		open: show,
		content: _content_resume("b5", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<p>tag ${_text_mark($scope3_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
			$cg__input_label && _patch_render($scope3_id, "b4");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
				_: $wi__input_open__OR__input_label && _scope_with_id($scope0_id),
				Cj: $wi__input_label && 2
			}), $cg__input_label && "b4", $wg__input_label);
			$wg__input_label || _resume_branch($scope3_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_dynamic_tag($scope0_id, "d", _client_renders($scope0_reason, 1) ? 0 : show ? "div" : "section", {}, 26, _content("b6", () => {
		const $scope4_id = _scope_id();
		_scope_reason();
		_html(`<p>own ${_text_mark($scope4_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2)}</p>`);
		$cg__input_label && _patch_render($scope4_id, "b7");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: $wi__input_open__OR__input_label && _scope_with_id($scope0_id),
			Cj: $wi__input_label && 3
		}), $cg__input_label && "b7", $wg__input_label);
		$wg__input_label || _resume_branch($scope4_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.label,
		j: $wi__input_label && $input_label__closures,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2),
		c: _existing_scope($childScope3)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "b8", "h");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$2],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button>+</button>`)($template$1, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_set_scope_reason(14 | $uf__input_label << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	param_host_default({
		open,
		label: input.label
	});
	_patch_child_end();
	_set_scope_reason(14 | $uf__input_label << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	const_host_default({
		open,
		label: input.label
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, {
		g: open,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
