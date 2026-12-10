// page-one.marko
const $template$2 = "<p class=one>one <!></p>";
const $walks$1 = "Db%l";
const $setup$2 = [[]];
_shells({ a: "a;Db%;<p class=one>one <!></p>" });
var page_one_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p class=one>one ${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {});
});

// tags/maybe-standalone.marko
const $template$1 = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	d: "d;b%;<!><!><!>",
	d2: "d2;D%;<section><!></section>",
	d3: "d3;D%;<div class=embedded><!></div>"
});
var maybe_standalone_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 2), $cg__input_content = _client_guard($scope0_reason, 2), $wi__input_content = _write_if($scope0_reason, 2), $wi__input_standalone__OR__input_content = _write_if($scope0_reason, 0), $ui__input_standalone = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $cg__input_standalone = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.standalone) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
			_html("</section>");
			$cg__input_content && _patch_render($scope1_id, "d0");
			$wi__input_standalone__OR__input_content && _scope($scope1_id, { _: $wi__input_content && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<div class=embedded>");
			_dynamic_tag($scope2_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
			_html("</div>");
			$cg__input_content && _patch_render($scope2_id, "d1");
			$wi__input_standalone__OR__input_content && _scope($scope2_id, { _: $wi__input_content && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["d2", "d3"], $scope0_reason, 1);
	$fg__input_content && $cg__input_standalone && _patch_render($scope0_id, "d0", "e");
	$fg__input_content && $cg__input_standalone && _patch_render($scope0_id, "d1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_standalone || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_standalone && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// page-two.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p class=two> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&D l`)("b%c");
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	b3: "b3 b2!b0; D%c%;<button class=x><!> <!></button>",
	b: [$setup, `;${((_w0) => `b/${_w0}&D l`)("b%c")};${((_w0) => `<!>${_w0}<p class=two> </p>`)($template$1)}`]
});
var page_two_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = input.start;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	maybe_standalone_default({ content: _content("b3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=x>${_text_mark($scope1_id, "b", count)} ${_text_mark($scope1_id, "c", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b0");
		$cg__input_label && _patch_render($scope1_id, "b1");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b1"), "b2");
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<p class=two>${_text_mark($scope0_id, "b", count + 1)}</p>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b4", count);
	_scope($scope0_id, {
		g: count,
		h: _write_if($scope0_reason, 1) && $input_label__closures,
		i: $count__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
const $PageOne_withLoadAssets = withLoadAssets(() => page_one_default, "a", flush, "_a");
const $PageTwo_withLoadAssets = withLoadAssets(() => page_two_default, "b", flush, "_b");
_shells({
	c: "c;E m%;<header><h1> </h1></header><!><!>",
	c3: [[
		[],
		[],
		["b>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$2)}`],
	c4: [[
		[],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $ui__input_page = _unfilled_if($scope0_reason, 2), $wi__input_page = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $cg__input_page = _client_guard($scope0_reason, 2), $fg__input_start = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<header><h1>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1></header>`);
	_if(() => {
		if (input.page <= 0) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$PageOne_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "c0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | $uf__input_label << 3);
			const $childScope2 = _peek_scope_id($scope2_id, "b", 0);
			$PageTwo_withLoadAssets({
				label: input.label,
				start: input.start
			});
			_patch_child_end();
			$cg__input_label && _patch_render($scope2_id, "c1");
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "c2");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				b: _existing_scope($childScope2)
			});
			return 1;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["c3", "c4"], $scope0_reason, 2);
	$fg__input_label && $cg__input_page && _patch_render($scope0_id, "c0", "e");
	$fg__input_label && $cg__input_page && _patch_render($scope0_id, "c1", "e");
	$fg__input_start && $cg__input_page && _patch_render($scope0_id, "c2", "g");
	_scope($scope0_id, {
		e: $wi__input_page && ($ui__input_page || _unfilled_if($scope0_reason, 1)) && input.label,
		g: $wi__input_page && ($ui__input_page || _unfilled_if($scope0_reason, 3)) && input.start
	}) || ($fg__input_label && $ui__input_page && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)), $fg__input_start && $ui__input_page && _patch_write($scope0_id, "xg", input.start, !_server_guard($scope0_reason, 3)));
}, 1);
