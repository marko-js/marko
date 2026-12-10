// tags/card.marko
_shells({ b: "b;D%;<div><!></div>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const unit = "km";
			_if(() => {
				if ($global$1.flag) {
					const $scope2_id = _scope_id();
					_set_scope_reason(0);
					_patch_child(0);
					card_default({ content: _content("a0", () => {
						_scope_reason();
						_scope_id();
						_html(`<em>${_escape(unit)}</em>`);
					}, $scope2_id) });
					_patch_child_end();
					_scope($scope2_id, {});
					return 0;
				}
			}, $scope1_id, "a", $scope0_page, $scope0_page, 0, 0, 1);
			_fill_global_subscribe("a1", $scope1_id, 1);
			_scope($scope1_id, { b: $scope0_page && unit });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, { c: open });
}, 1);
