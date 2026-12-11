// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let active = true;
	let count = 1;
	let open = false;
	let target = "body";
	_html("<div id=slot></div>");
	_portal_class("html", "app");
	const $portal_mask = _portal_class_item("html", "is-active", active) | _portal_attr("html", "data-mode", "on") << 1;
	_portal_resume($scope0_id, "a0", 1, { "S0": $portal_mask }, 1);
	const $portal_mask2 = _portal_class_item("body", "active", active) | _portal_style_item("body", "--root", count) << 1;
	_portal_resume($scope0_id, "a1", $portal_mask2, { "S1": $portal_mask2 }, 1);
	_if(() => {}, $scope0_id, "a");
	_html(`<button id=toggle-active>Active</button>${_el_mark($scope0_id, "b")}<button id=toggle-open>Open</button>${_el_mark($scope0_id, "c")}<button id=swap-target>Swap</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		g: active,
		h: count,
		i: open,
		j: target,
		k: $count__closures
	});
}, 1);
