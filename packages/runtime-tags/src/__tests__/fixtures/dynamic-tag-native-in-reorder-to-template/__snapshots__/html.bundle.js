// tags/card.marko
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</div>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 0), $wi__input_p = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $native__closures = /* @__PURE__ */ new Set();
	const $input_p__closures = /* @__PURE__ */ new Set();
	let native = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.p, (v) => {
			const $scope2_id = _scope_id();
			const $await_content__v__closures = /* @__PURE__ */ new Set();
			_dynamic_tag($scope2_id, "a", "b", {}, _content_resume("a0", () => {
				const $scope4_id = _scope_id();
				_scope_reason();
				_html(_text_mark($scope4_id, "a", v, $wg__input_p * 2));
				_subscribe($wi__input_p && $await_content__v__closures, _scope($scope4_id, { _: _scope_with_id($scope2_id) }), "a1", $wg__input_p);
			}, $scope2_id));
			_subscribe($native__closures, _scope($scope2_id, {
				c: v,
				i: $wi__input_p && $await_content__v__closures
			}), "a2");
		});
		_subscribe($wi__input_p && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a3", 0);
		$wg__input_p && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a4");
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		f: native,
		h: $native__closures,
		g: $wi__input_p && $input_p__closures
	});
}, 1);
